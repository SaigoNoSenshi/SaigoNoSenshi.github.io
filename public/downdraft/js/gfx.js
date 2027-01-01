// Renderer: scattering sky, eroded terrain, summed-wave water, ray-marched clouds, film grade.
import * as THREE from './three.min.js?v=2';
import { L, NX, NS, CELL } from './paths.js?v=2';
export const TIERS = {
  phone:  { lite: 1, lod: .72, dpr: 1.75, msaa: 0, div: 4, steps: 14, shafts: 1, blur: 0, refl: 6, shadow: 1024, far: 8000, trees: .6, parts: 750 },
  low:    { lite: 1, lod: .62, dpr: 1,    msaa: 0, div: 4, steps: 10, shafts: 0, blur: 0, refl: 0,  shadow: 0,    far: 6500, trees: .35, parts: 500 },
  medium: { lod: .8, dpr: 1.35, msaa: 2, div: 3, steps: 18, shafts: 1, blur: 3, refl: 9,  shadow: 1024, far: 8500, trees: .7,  parts: 900 },
  high:   { lod: 1, dpr: 1.75, msaa: 4, div: 2, steps: 28, shafts: 1, blur: 6, refl: 16, shadow: 2048, far: 11000, trees: 1,  parts: 1500 },
};
export const U = { // uniforms every material shares
  uT: { value: 0 }, uSun: { value: new THREE.Vector3(0, .2, -1) }, uSunC: { value: new THREE.Color() }, uAmb: { value: new THREE.Color() }, uGnd: { value: new THREE.Color() },
  uSky: { value: null }, uAir: { value: new THREE.Vector3(.0001, .002, 0) }, uAirC: { value: new THREE.Color(1, 1, 1) }, uJet: { value: new THREE.Vector3() }, uJetR: { value: new THREE.Vector3(1, 0, 0) }, uJetF: { value: new THREE.Vector3(0, 0, -1) },
  uN: { value: null }, uH: { value: null }, uHs: { value: null }, uD: { value: null }, uFlash: { value: 0 }, uWind: { value: new THREE.Vector2() }, uCloudSh: { value: .4 },
};
const AIR = /* glsl */`
uniform sampler2D uSky; uniform vec3 uSun, uSunC, uAir, uAirC; uniform float uFlash;
vec2 skyUv(vec3 d){ return vec2(atan(d.x,-d.z)*.15915494+.5, asin(clamp(d.y,-1.,1.))*.31830989+.5); }
vec3 air(vec3 c, vec3 p){ // height fog lit by the sky behind it
  vec3 v=p-cameraPosition; float l=length(v); vec3 d=v/max(l,.001); float k=uAir.y, dy=d.y*k;
  float h=exp(-max(cameraPosition.y-uAir.z,-200.)*k); float o=uAir.x*h*(abs(dy*l)>1e-3?(1.-exp(-dy*l))/dy:l);
  float f=1.-exp(-max(o,0.)); vec3 e=normalize(vec3(d.x,max(d.y,.015),d.z));
  vec3 s=textureLod(uSky,skyUv(e),3.5).rgb*uAirC*(1.+uFlash*1.6);
  return c*exp(-max(o,0.)*vec3(.82,1.,1.22))+s*f; }`;
Object.assign(THREE.ShaderChunk, {
  fog_pars_vertex: '#ifdef USE_FOG\nvarying vec3 vAir;\n#endif',
  fog_vertex: '#ifdef USE_FOG\nvec4 aP=vec4(transformed,1.);\n#ifdef USE_INSTANCING\naP=instanceMatrix*aP;\n#endif\nvAir=(modelMatrix*aP).xyz;\n#endif',
  fog_pars_fragment: '#ifdef USE_FOG\nvarying vec3 vAir;\n' + AIR + '\n#endif',
  fog_fragment: '#ifdef USE_FOG\ngl_FragColor.rgb=air(gl_FragColor.rgb,vAir);\n#endif',
});
const airU = { uSky: U.uSky, uSun: U.uSun, uSunC: U.uSunC, uAir: U.uAir, uAirC: U.uAirC, uFlash: U.uFlash };
export function lit(o = {}) { const m = new THREE.MeshStandardMaterial(o); m.onBeforeCompile = s => Object.assign(s.uniforms, airU); m.customProgramCacheKey = () => 'air'; return m; }
export function glow(color, k = 3, o = {}) { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), ...o }); m.onBeforeCompile = s => Object.assign(s.uniforms, airU); m.customProgramCacheKey = () => 'air'; return m; }
export function airMat(o) { return new THREE.ShaderMaterial({ ...o, uniforms: { ...airU, uT: U.uT, ...o.uniforms }, fragmentShader: AIR + o.fragmentShader }); }

async function inflate(url, onp) {
  const r = await fetch(url); if (!r.ok) throw new Error('could not load ' + url); const b = new Uint8Array(await r.arrayBuffer()); onp && onp();
  if (b[0] !== 31 || b[1] !== 139) return b; // the server already unpacked it
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
const FSQ = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const mod = (a, n) => ((a % n) + n) % n;

export class Gfx {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    const s = this.scene = new THREE.Scene(); s.fog = new THREE.Fog(0xffffff, 1, 2); this.cam = new THREE.PerspectiveCamera(62, 1, 2, 30000);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); s.add(this.sun, this.sun.target); this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0); s.add(this.hemi);
    const c = this.sun.shadow.camera; c.left = c.bottom = -34; c.right = c.top = 34; c.near = 1; c.far = 260; this.sun.shadow.bias = -.0015; this.sun.shadow.normalBias = .06;
    this.q = TIERS.medium; this.scale = 1; this.fx = { hurt: 0, ice: 0, heat: 0, sand: 0, slow: 0, white: 0, speed: 0 };
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.Camera(); this.prev = new THREE.Matrix4(); this.maps = {};
    this.initSky(); this.initWater(); this.initTerrain(); this.initPost();
  }
  pass(m, t) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.qs, this.qc); }
  async loadNoise() {
    const b = await inflate('data/noise.bin'), v = 64 * 64 * 64 * 2; const t = new THREE.Data3DTexture(b.slice(0, v), 64, 64, 64); t.format = THREE.RGFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; this.cloudM.uniforms.uV.value = t;
    const d = new THREE.DataTexture(b.slice(v), 512, 512); d.wrapS = d.wrapT = THREE.RepeatWrapping; d.magFilter = THREE.LinearFilter; d.minFilter = THREE.LinearMipmapLinearFilter; d.generateMipmaps = true; d.anisotropy = 4; d.needsUpdate = true; U.uD.value = d; this.finM.uniforms.uD.value = d;
  }
  async loadMap(name) {
    if (this.maps[name]) return this.maps[name]; const b = await inflate('data/' + name + '.bin'), n = NX * NS, H = new Float32Array(n);
    for (let i = 0; i < NX; i++) { let p = 0; for (let j = 0; j < NS; j++) { const k = j * NX + i, z = b[k] | b[n + k] << 8; p += (z >>> 1) ^ -(z & 1); H[k] = p / 5; } }
    this.maps = { [name]: H }; return H; // keep one map in memory
  }
  // ---- sky -----------------------------------------------------------------
  initSky() {
    this.skyT = new THREE.WebGLRenderTarget(512, 256, { type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, wrapS: THREE.RepeatWrapping }); U.uSky.value = this.skyT.texture; this.skyT.texture.mapping = THREE.EquirectangularReflectionMapping;
    this.skyM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uSun: U.uSun, uR: { value: new THREE.Vector3(5.8, 13.5, 33.1) }, uM: { value: new THREE.Vector4(1, 1, 1, 8) }, uOver: { value: new THREE.Vector4(.5, .5, .5, 0) }, uE: { value: 20 } }, vertexShader: FSQ, fragmentShader: `
      varying vec2 vUv; uniform vec3 uSun,uR; uniform vec4 uM,uOver; uniform float uE;
      vec2 rs(vec3 o, vec3 d, float r){ float b=dot(o,d), c=dot(o,o)-r*r, h=b*b-c; if(h<0.) return vec2(1e9,-1e9); h=sqrt(h); return vec2(-b-h,-b+h); }
      void main(){ float az=(vUv.x-.5)*6.2831853, el=(vUv.y-.5)*3.1415927; vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el)); vec3 vd=normalize(vec3(d.x,max(d.y,.004),d.z));
        // Rayleigh + Mie single scattering
        vec3 o=vec3(0.,6361.,0.); float t1=rs(o,vd,6420.).y, st=t1/18.; vec3 bR=uR*1e-3, bM=uM.rgb*uM.w*1e-3; float mu=dot(vd,uSun), g=.78; float pR=.0596831*(1.+mu*mu), pM=.1193662*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
        vec3 sR=vec3(0.), sM=vec3(0.); float oR=0., oM=0.;
        for(int i=0;i<18;i++){ vec3 p=o+vd*(float(i)+.5)*st; float h=length(p)-6360.; float r=exp(-h/8.)*st, m=exp(-h/1.3)*st; oR+=r; oM+=m; float lt=rs(p,uSun,6420.).y/6., a=0., b=0.; for(int j=0;j<6;j++){ float hh=length(p+uSun*(float(j)+.5)*lt)-6360.; a+=exp(-max(hh,0.)/8.)*lt; b+=exp(-max(hh,0.)/1.3)*lt; }
          vec3 T=exp(-(bR*(oR+a)+bM*1.1*(oM+b))); sR+=T*r; sM+=T*m; }
        vec3 c=uE*(sR*bR*pR+sM*bM*pM); float up=smoothstep(-.02,.55,d.y);
        c=mix(c,uOver.rgb*(.75+.5*up)*(1.+.9*pow(max(mu,0.),5.)),uOver.w); if(d.y<0.) c*=mix(1.,.45,smoothstep(0.,-.5,d.y)); gl_FragColor=vec4(min(c,vec3(60.)),1.); }` });
    const dome = this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...airU, uT: U.uT, uStars: { value: 0 }, uDisc: { value: 1 } },
      vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*1000.,1.); gl_Position=p.xyww; }',
      fragmentShader: AIR + `varying vec3 vD; uniform float uStars,uDisc,uT; float h(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); }
      void main(){ vec3 d=normalize(vD); vec3 c=textureLod(uSky,skyUv(d),0.).rgb*(1.+uFlash); float m=dot(d,uSun); c+=uSunC*uDisc*(smoothstep(.99985,.99995,m)*40.+pow(max(m,0.),900.)*3.); if(uStars>0.){ vec3 g=floor(d*220.); float r=h(g); c+=step(.9975,r)*uStars*(.4+.6*sin(uT*2.+r*900.))*smoothstep(0.,.3,d.y); } gl_FragColor=vec4(c,1.); }` }));
    dome.frustumCulled = false; dome.renderOrder = 2; /* last of the solids, so hidden sky costs nothing */ this.scene.add(dome); this.pm = new THREE.PMREMGenerator(this.r);
  }
  // ---- terrain -------------------------------------------------------------
  initTerrain() {
    const n = 32, W = n + 3, pos = [], idx = []; for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) { const a = Math.min(n, Math.max(0, i - 1)), b = Math.min(n, Math.max(0, j - 1)); pos.push(a, (i === 0 || j === 0 || i === W - 1 || j === W - 1) ? -1 : 0, b); }
    for (let j = 0; j < W - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); this.tA = new THREE.InstancedBufferAttribute(new Float32Array(900 * 3), 3); this.tA.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aO', this.tA); g.instanceCount = 0;
    this.terU = { rock: { value: new THREE.Color() }, rock2: { value: new THREE.Color() }, flat_: { value: new THREE.Color() }, flat2: { value: new THREE.Color() }, snow: { value: new THREE.Color() }, uSnow: { value: new THREE.Vector3(500, 200, .7) }, uStrata: { value: 0 }, uHot: { value: 0 }, uSea: { value: 0 }, uVeg: { value: 0 } };
    this.terM = new THREE.ShaderMaterial({ uniforms: { ...airU, ...this.terU, uT: U.uT, uAmb: U.uAmb, uGnd: U.uGnd, uN: U.uN, uH: U.uH, uD: U.uD, uJet: U.uJet, uJetR: U.uJetR, uJetF: U.uJetF, uWind: U.uWind, uCloudSh: U.uCloudSh },
      vertexShader: `attribute vec3 aO; uniform highp sampler2D uH; varying vec3 vP; varying vec2 vM;
      void main(){ vec2 g=aO.xy+position.xz*aO.z; int ix=int(floor(g.x+.5)); int m=((ix%512)+512)%512; if(m>255) m=511-m; int iz=int(floor(g.y+.5)); iz=((iz%${NS})+${NS})%${NS};
        float h=texelFetch(uH,ivec2(m,iz),0).r+position.y*aO.z*16.; vP=vec3((g.x-127.5)*10.,h,-g.y*10.); vM=vec2((g.x+.5)/256.,(float(iz)+.5)/${NS}.); if(float(iz)<.5&&position.z>0.) vM.y=1.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: AIR + `varying vec3 vP; varying vec2 vM; uniform sampler2D uN,uD; uniform vec3 rock,rock2,flat_,flat2,snow,uAmb,uGnd,uSnow,uJet,uJetR,uJetF; uniform float uStrata,uHot,uSea,uT,uCloudSh,uVeg; uniform vec2 uWind;
      void main(){ float sz=-vP.z/${L}.; vec4 b=texture2D(uN,vec2(vM.x,sz)); float fl=mod(floor(vM.x),2.)<.5?1.:-1.; vec3 n; n.xz=(b.xy*2.-1.)*1.002; n.x*=fl; n.y=sqrt(max(.02,1.-dot(n.xz,n.xz))); float dist=distance(vP,cameraPosition);
        vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec2 q=vP.xz; vec4 a0=texture2D(uD,q/52.), a1=texture2D(uD,q/410.), a2=texture2D(uD,q/2300.); 
        #ifdef LITE
        vec4 rx=texture2D(uD,(w.x>w.z?vP.zy:vP.xy)/vec2(64.,90.)), rz=rx;
        #else
        vec4 rx=texture2D(uD,vP.zy/vec2(64.,90.)), rz=texture2D(uD,vP.xy/vec2(64.,90.));
        #endif
        
        vec4 d=a0*w.y+rx*w.x+rz*w.z; float near=exp(-dist/900.); vec3 dn=vec3((a0.x-.5)*w.y+(rz.x-.5)*w.z,(rx.y-.5)*w.x+(rz.y-.5)*w.z,(a0.y-.5)*w.y+(rx.x-.5)*w.x); vec2 mn=(a1.xy-.5);
        float hgt=vP.y+(a1.a-.5)*90.+(a2.a-.5)*120.;
        vec3 N=normalize(n+dn*1.5*(.25+.75*near)+vec3(mn.x,0.,mn.y)*.9);
        float sl=n.y+(d.b-.5)*.22+(a1.b-.5)*.12; vec3 rk=mix(rock,rock2,clamp(a1.a*1.6-.3+(d.b-.5)*.8,0.,1.)); if(uStrata>0.){ float st=vP.y/23.+(a2.a-.5)*3.+(a1.b-.5)*.5; float bnd=fract(sin(floor(st)*91.7)*437.5); rk=mix(rk,mix(rock*1.35,rock2*.6,bnd),uStrata*.75); }
        rk*=.55+.75*d.b; float fk=smoothstep(uSnow.z-.05,uSnow.z+.12,sl); vec3 ft=mix(flat_,flat2,clamp(a1.a*1.8-.4+(a0.b-.5)*.5,0.,1.))*(.72+.5*a0.b); vec3 c=mix(rk,ft,fk);
        float beach=smoothstep(uSea+9.,uSea+1.,vP.y+(a0.b-.5)*5.); c=mix(c,rock*.55,beach*(1.-uHot));
        float sn=smoothstep(uSnow.x,uSnow.x+uSnow.y,hgt)*smoothstep(.5,.72,sl); c=mix(c,snow*(.86+.2*a0.b),sn); vec3 em=vec3(0.);
        if(uHot>0.){ float cr=smoothstep(.60,.72,1.-abs(a1.b-.5)*2.6-.2+(d.b-.5)*.5)*smoothstep(150.,-10.,vP.y-a2.a*90.); em=vec3(5.,.75,.08)*cr*cr*uHot*(.6+.4*sin(uT*.7+a2.a*30.)); }
        float cs=1.-uCloudSh*smoothstep(.42,.62,texture2D(uD,(q+uWind*uT)/5200.).a);
        float nl=max(dot(N,uSun),0.), sh=b.a*b.a*cs; vec3 J=uJet-vP; float al=dot(J,uSun); if(al>0.&&al<700.){ vec3 o=J-uSun*al; float u=abs(dot(o,uJetR)), v=dot(o,uJetF); float sp=al*.012+.8; float bd=1.-smoothstep(0.,sp,max(u-1.6,abs(v)-11.)); float wg=1.-smoothstep(0.,sp,max(u-8.,abs(v-2.+u*.55)-2.8)); sh*=1.-max(bd,wg)*.85*exp(-al/420.); }
        float ao=b.b*(.65+.35*smoothstep(.2,.6,d.b)); vec3 li=uSunC*nl*sh+mix(uGnd,uAmb,N.y*.5+.5)*ao*(1.+uFlash*3.); c=c*li+em;
        vec3 V=normalize(cameraPosition-vP), Hh=normalize(V+uSun); float gl=mix(18.,90.,max(sn,beach)); c+=uSunC*sh*pow(max(dot(N,Hh),0.),gl)*nl*mix(.03,.35,max(sn*.7,beach));
        gl_FragColor=vec4(air(c,vP),1.); }` });
    this.ter = new THREE.Mesh(g, this.terM); this.ter.frustumCulled = false; this.scene.add(this.ter);
  }
  placeTerrain(px, ps) { // three rings of detail, 320 m tiles, only what the camera can see
    const a = this.tA.array, far = this.q.far, S = 32; let n = 0; const j0 = Math.floor(ps / 10 / S), cf = this.cam; const fx = this._fx, fs = this._fs;
    const put = (i, j, st) => { if (n >= 900) return; const x = (i + st / 2) * S * 10 - 1275 - px, s = (j + st / 2) * S * 10 - ps, r = st * S * 7.6; const dt = x * fx + s * fs; if (dt < -r) return; if (Math.abs(x * fs - s * fx) - r * 1.3 > dt * this._tan + r * .4) return; a[n * 3] = i * S; a[n * 3 + 1] = j * S; a[n * 3 + 2] = st; n++; };
    const J = Math.floor(j0 / 4) * 4, far4 = Math.ceil(far / 1280) * 4; for (let j = J - 4; j < J + far4; j += 4) for (let i = -16; i < 24; i += 4) { const cx = (i + 2) * 320 - 1275 - px, cs = (j + 2) * 320 - ps, d = Math.max(Math.abs(cx) - 640, Math.abs(cs) - 640); if (d > 3600 * this.q.lod || i < -4 || i > 8) put(i, j, 4); else for (let y = 0; y < 4; y += 2) for (let x = 0; x < 4; x += 2) { const ex = Math.max(Math.abs((i + x + 1) * 320 - 1275 - px), Math.abs((j + y + 1) * 320 - ps)) - 320; if (ex > 1150 * this.q.lod) put(i + x, j + y, 2); else for (let v = 0; v < 2; v++) for (let u = 0; u < 2; u++) put(i + x + u, j + y + v, 1); } }
    this.ter.geometry.instanceCount = n; this.tA.needsUpdate = true; this.tA.clearUpdateRanges(); this.tA.addUpdateRange(0, n * 3);
  }
  bakeLight(H, sun) { // normals, ambient occlusion and sun shadow from the height map
    const o = this._light || (this._light = new Uint8Array(NX * NS * 4)), sx = sun.x, ss = -sun.z, sy = sun.y, hl = Math.hypot(sx, ss) || 1e-4, ux = sx / hl, us = ss / hl, tan = sy / hl, X = i => i < 0 ? 0 : i > NX - 1 ? NX - 1 : i;
    for (let j = 0; j < NS; j++) { const u = mod(j + 1, NS) * NX, d = mod(j - 1, NS) * NX, c = j * NX, u4 = mod(j + 5, NS) * NX, d4 = mod(j - 5, NS) * NX; for (let i = 0; i < NX; i++) {
      const h = H[c + i], nx = -(H[c + X(i + 1)] - H[c + X(i - 1)]) / 20, ns = -(H[u + i] - H[d + i]) / 20, l = 1 / Math.sqrt(1 + nx * nx + ns * ns), k = (c + i) * 4; o[k] = (nx * l * .5 + .5) * 255; o[k + 1] = (-ns * l * .5 + .5) * 255;
      const av = (H[c + X(i + 5)] + H[c + X(i - 5)] + H[u4 + i] + H[d4 + i]) / 4 - h; o[k + 2] = Math.max(70, Math.min(255, 215 - av * 2.6));
      let v = 1; for (let t = 2, q = 0; q < 30; q++) { const ii = i + ux * t + .5 | 0; if (ii < 0 || ii >= NX) break; const g = H[mod(j + us * t + .5 | 0, NS) * NX + ii] - (h + 3 + t * CELL * tan); if (g > 0) { v = Math.min(v, 1 - g / (t * 1.1 + 3)); if (v <= 0) { v = 0; break; } } t *= 1.15; } o[k + 3] = Math.sqrt(v) * 255;
    } }
    const T = (a, f, t) => { const x = new THREE.DataTexture(a, NX, NS, f, t); x.wrapS = THREE.MirroredRepeatWrapping; x.wrapT = THREE.RepeatWrapping; x.needsUpdate = true; return x; };
    [U.uN, U.uH, U.uHs].forEach(u => u.value && u.value.dispose()); const N = U.uN.value = T(o, THREE.RGBAFormat, THREE.UnsignedByteType); N.magFilter = THREE.LinearFilter; N.minFilter = THREE.LinearMipmapLinearFilter; N.generateMipmaps = true; N.anisotropy = 4;
    U.uH.value = T(H, THREE.RedFormat, THREE.FloatType); const hf = new Uint16Array(H.length); for (let i = 0; i < H.length; i++) hf[i] = THREE.DataUtils.toHalfFloat(H[i]); const hs = U.uHs.value = T(hf, THREE.RedFormat, THREE.HalfFloatType); hs.magFilter = hs.minFilter = THREE.LinearFilter;
  }
  // ---- water ---------------------------------------------------------------
  initWater() {
    this.waveT = new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false });
    const wv = []; let sd = 5; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 64; i++) { const k = 1 + Math.pow(i / 64, 1.7) * 30, a = (R() - .5) * 2.6 + .5; wv.push(new THREE.Vector4(Math.round(Math.cos(a) * k), Math.round(Math.sin(a) * k) || 1, .55 / Math.pow(k, 1.15), R() * 6.28)); }
    this.waveM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uT: U.uT, w: { value: wv } }, vertexShader: FSQ, fragmentShader: `varying vec2 vUv; uniform float uT; uniform vec4 w[64]; void main(){ vec3 o=vec3(0.); for(int i=0;i<64;i++){ vec2 k=w[i].xy*6.2831853; float f=dot(k,vUv)+w[i].w+uT*sqrt(length(w[i].xy))*.72; float c=cos(f), a=w[i].z; o.x+=a*sin(f); o.yz+=a*c*k; } gl_FragColor=vec4(o.x,o.yz/400.,1.); }` });
    const g = new THREE.PlaneGeometry(1, 1, 1, 1); g.rotateX(-Math.PI / 2); this.watU = { deep: { value: new THREE.Color() }, shal: { value: new THREE.Color() }, uSea: { value: 0 }, uRock: { value: new THREE.Color() }, uWake: { value: 0 }, uChop: { value: 1 }, uLava: { value: 0 } };
    const mk = n => new THREE.ShaderMaterial({ defines: { REFL: n }, uniforms: { ...airU, ...this.watU, uRef: this.uRef || (this.uRef = { value: 99 }), uW: { value: this.waveT.texture }, uT: U.uT, uHs: U.uHs, uN: U.uN, uD: U.uD, uAmb: U.uAmb, uJet: U.uJet, uJetF: U.uJetF },
      vertexShader: 'varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
      fragmentShader: AIR + `varying vec3 vP; uniform sampler2D uW,uHs,uN,uD; uniform vec3 deep,shal,uRock,uAmb,uJet,uJetF; uniform float uSea,uT,uWake,uChop,uLava; uniform int uRef;
      vec2 mp(vec3 p){ return vec2((p.x/10.+128.)/256.,-p.z/${L}.); }
      void main(){ vec3 V=normalize(vP-cameraPosition); float dist=distance(vP,cameraPosition); vec2 q=vP.xz; float bed=texture2D(uHs,mp(vP)).r, dp=uSea-bed;
        if(uLava>.5){ vec2 f=q+vec2(0.,uT*7.); vec4 a=texture2D(uD,f/330.), b=texture2D(uD,(q+vec2(uT*3.,uT*4.))/120.); float cr=1.-abs(a.a-.5)*3.2-abs(b.b-.45)*.7+(a.b-.5)*.35; float hot=smoothstep(.45,.98,cr)+smoothstep(7.,0.,dp)*.45; vec3 c=mix(vec3(.03,.02,.02)*(.6+b.b)*(uAmb*2.+.4),vec3(6.5,1.,.07),hot*hot)+vec3(.55,.05,.006)*smoothstep(.0,.7,cr)*.6; gl_FragColor=vec4(air(c,vP),1.); return; }
        vec4 w1=texture2D(uW,q/400.), w2=texture2D(uW,vec2(q.y,-q.x)/97.+.3), w3=texture2D(uW,q/1900.); float nr=exp(-dist/650.); vec2 sl=(w1.yz+w2.yz*vec2(1.,-1.)*.8*nr+w3.yz*1.2)*uChop*(.35+.65*exp(-dist/2600.));
        vec2 J=q-uJet.xz; float back=-dot(J,uJetF.xz), sd=abs(dot(J,vec2(-uJetF.z,uJetF.x))); float wk=0.; if(uWake>0.&&back>-6.&&back<420.){ float ww=4.+back*.11; wk=uWake*(smoothstep(ww+3.,ww-2.,sd)*.45+smoothstep(4.+back*.02,0.,abs(sd-ww)))*exp(-max(back,0.)/170.); }
        vec3 N=normalize(vec3(-sl.x,1.,-sl.y)); float c0=max(dot(-V,N),0.02), F=.02+.98*pow(1.-c0,5.); vec3 R=reflect(V,N); R.y=abs(R.y)+.004; vec3 rf=textureLod(uSky,skyUv(normalize(R)),1.5).rgb*(1.+uFlash);
        #if REFL>0
        vec3 Rf=normalize(vec3(R.x,max(R.y,.01),R.z)); float t=14.; for(int i=0;i<REFL;i++){ if(i>=uRef) break; vec3 p=vP+Rf*t; float h=texture2D(uHs,mp(p)).r; if(h>p.y){ vec4 nn=texture2D(uN,mp(p)); vec3 n3=vec3(nn.x*2.-1.,.6,nn.y*2.-1.); vec3 rc=uRock*(uSunC*max(dot(normalize(n3),uSun),0.)*nn.a+uAmb*nn.b); vec3 fg=textureLod(uSky,skyUv(vec3(V.x,.02,V.z)),3.5).rgb*uAirC; rf=mix(fg,rc,exp(-(t+dist)*uAir.x*.9)); break; } t*=REFL>12?1.42:1.8; }
        #endif
        float dk=1.-exp(-max(dp,0.)*.085); vec3 body=mix(shal,deep,dk)*(uAmb*1.1+uSunC*max(uSun.y,.05)*.55); body+=shal*pow(max(dot(V,uSun),0.),3.)*max(w1.x,0.)*.25*uSunC;
        vec3 c=mix(body,rf,F); vec3 Hh=normalize(uSun-V); c+=uSunC*pow(max(dot(N,Hh),0.),mix(900.,160.,clamp(dist/2500.,0.,1.)))*(2.6+F*14.);
        float ft=texture2D(uD,q/38.+uT*.008).b, fo=smoothstep(4.5,.2,dp+sin(uT*.9+w3.x*9.)*1.1)*smoothstep(.35,.6,ft)+smoothstep(.95,1.7,w1.x*uChop+w2.x*.3)*ft*nr*.9+wk*smoothstep(.15,.55,ft); c=mix(c,(uAmb+uSunC*.35)*.95,clamp(fo,0.,.92)); gl_FragColor=vec4(air(c,vP),1.); }` });
    this.mkWater = mk; this.wat = new THREE.Mesh(g, mk(9)); this.wat.frustumCulled = false; this.wat.scale.set(9000, 1, 13000); this.scene.add(this.wat);
  }
  // ---- clouds + post -------------------------------------------------------
  initPost() {
    const N = null; this.cloudM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines: { STEPS: 16 }, uniforms: { ...airU, uStep: { value: 16 }, uV: { value: N }, uDep: { value: N }, uInv: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uLay: { value: new THREE.Vector4(420, 900, .5, 1) }, uLow: { value: 0 }, uCol: { value: new THREE.Color(1, 1, 1) }, uAmb: U.uAmb, uT: U.uT, uWind: U.uWind, uJet: U.uJet, uPx: { value: new THREE.Vector2() }, uBolt: { value: new THREE.Vector4() } }, vertexShader: FSQ,
      fragmentShader: 'precision highp sampler3D;\n' + AIR + `varying vec2 vUv; uniform sampler3D uV; uniform highp sampler2D uDep; uniform mat4 uInv; uniform vec4 uLay,uBolt; uniform vec3 uCam,uCol,uAmb,uJet; uniform float uLow,uT; uniform int uStep; uniform vec2 uWind,uPx;
      float den(vec3 p, bool fine){ float h=(p.y-uLay.x)/(uLay.y-uLay.x); if(h<0.||h>1.) return 0.; vec3 q=vec3(p.x+uWind.x*uT,p.y,p.z+uWind.y*uT); 
        #ifdef LITE
        float cv=uLay.z, b=texture(uV,q/3000.).r;
        #else
        float cv=uLay.z+uLow*(texture(uV,vec3(q.x,900.,q.z)/9000.).r-.5); float b=texture(uV,q/3300.).r*.75+texture(uV,q/1250.+.37).r*.25;
        #endif
         float sh=smoothstep(0.,.18,h)*smoothstep(1.,.45,h); float d=clamp((b*sh-(.86-cv*.86))/.32,0.,1.); if(d<=0.) return 0.; if(fine) d=clamp((d-(1.-texture(uV,q/520.).g)*.42*(1.-d*.6))/.7,0.,1.);
        vec3 j=p-uJet; float bk=smoothstep(-40.,260.,j.z); d*=smoothstep(12.,mix(46.,20.,bk),length(vec3(j.x,j.y,max(0.,abs(j.z)-10.)*mix(1.,.05,step(0.,j.z))))); return d*uLay.w; }
      void main(){ float z=1e-9; for(int i=0;i<4;i++){ vec2 o=vec2(i&1,i>>1)-.5; z=max(z,texture2D(uDep,vUv+o*uPx).r); } vec4 wp=uInv*vec4(vUv*2.-1.,z*2.-1.,1.); vec3 e=wp.xyz/wp.w, rd=e-uCam; float mx=length(rd); rd/=mx; if(z>.999999) mx=14000.; mx=min(mx,14000.);
        float a=(uLay.x-uCam.y)/rd.y, b=(uLay.y-uCam.y)/rd.y; float t0=max(min(a,b),0.), t1=min(max(a,b),mx); if(abs(rd.y)<1e-4){ t0=uCam.y>uLay.x&&uCam.y<uLay.y?0.:1e9; t1=mx; } if(t1<=t0){ gl_FragColor=vec4(0.,0.,0.,1.); return; }
        t1=min(t1,t0+7000.); float jt=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float mu=dot(rd,uSun), g=.62; float ph=mix(.55,(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.9,.5); vec3 col=vec3(0.); float T=1., dsum=0., wsum=0.;
        for(int i=0;i<STEPS;i++){ if(i>=uStep) break; float f0=float(i)/float(uStep), f1=float(i+1)/float(uStep); f0*=f0; f1*=f1; float t=mix(t0,t1,mix(f0,f1,jt)), st=(t1-t0)*(f1-f0); vec3 p=uCam+rd*t; float d=den(p,true); if(d>.002){ 
        #ifdef LITE
        float sh=den(p+uSun*95.,false)*180.;
        #else
        float sh=den(p+uSun*55.,false)*55.+den(p+uSun*170.,false)*140.;
        #endif
         float be=exp(-sh*.016)+.25*exp(-sh*.004); float h=(p.y-uLay.x)/(uLay.y-uLay.x); vec3 li=uSunC*be*ph*(1.-exp(-d*9.))*.62+uAmb*(.45+.75*h)*(1.+uFlash*2.); if(uBolt.w>0.) li+=vec3(.8,.85,1.)*uBolt.w*exp(-distance(p,uBolt.xyz)/420.)*14.; float at=exp(-d*st*.017); col+=T*(1.-at)*li*uCol; dsum+=t*T*(1.-at); wsum+=T*(1.-at); T*=at; if(T<.02) break; } }
        if(wsum>0.){ vec3 q=air(col/wsum,uCam+rd*(dsum/wsum)); float ff=exp(-pow(dsum/wsum/9500.,4.)); col=q*wsum*ff; T=mix(1.,T,ff); } gl_FragColor=vec4(col,T); }` });
    const m = (f, u, d) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, defines: d || {}, vertexShader: FSQ, fragmentShader: 'varying vec2 vUv;\n' + f });
    this.dnM = m(`uniform sampler2D a; uniform vec2 px; uniform float th; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i&1,i>>1)*2.-1.; c+=min(texture2D(a,vUv+o*px).rgb,vec3(30.)); } c*=.25; float l=max(c.r,max(c.g,c.b)); c*=max(l-th,0.)/max(l,1e-4); gl_FragColor=vec4(c,1.); }`, { a: { value: N }, px: { value: new THREE.Vector2() }, th: { value: 0 } });
    this.upM = m(`uniform sampler2D a,b; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=0;i<8;i++){ float t=float(i)*.785398; c+=texture2D(a,vUv+vec2(cos(t),sin(t))*px*1.6).rgb; } gl_FragColor=vec4(c/8.*k+texture2D(b,vUv).rgb,1.); }`, { a: { value: N }, b: { value: N }, px: { value: new THREE.Vector2() }, k: { value: .8 } });
    this.shM = m(`uniform sampler2D a,cl; uniform highp sampler2D dep; uniform vec3 s; void main(){ vec2 d=(s.xy-vUv)/22.; vec2 u=vUv+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); float w=1.; vec3 c=vec3(0.); for(int i=0;i<20;i++){ float z=step(.99999,texture2D(dep,u).r); c+=min(texture2D(a,u).rgb,vec3(2.5))*z*texture2D(cl,u).a*w; w*=.94; u+=d; } gl_FragColor=vec4(c*s.z/20.,1.); }`, { a: { value: N }, cl: { value: N }, dep: { value: N }, s: { value: new THREE.Vector3() } });
    this.finM = m(`uniform sampler2D sc,cl,bl,sh,uD; uniform highp sampler2D dep; uniform mat4 inv,prv; uniform vec3 cam,uTone,uShad; uniform vec4 fx,fx2; uniform vec2 uCp; uniform float uT,uEx,uCov,uAsp; uniform vec2 nf;
      uniform vec2 uRes; uniform int uTap;
      float lu(vec3 c){ return dot(c/(1.+max(c.r,max(c.g,c.b))),vec3(.3,.59,.11)); }
      vec3 aa(vec2 u){ vec2 p=uRes; vec3 m=texture2D(sc,u).rgb; float M=lu(m),a=lu(texture2D(sc,u+p*vec2(-1.,-1.)).rgb),b=lu(texture2D(sc,u+p*vec2(1.,-1.)).rgb),c=lu(texture2D(sc,u+p*vec2(-1.,1.)).rgb),d=lu(texture2D(sc,u+p).rgb); float lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d))); if(hi-lo<max(.02,hi*.1)) return m; vec2 v=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float r=max((a+b+c+d)*.03,.004); v=clamp(v/(min(abs(v.x),abs(v.y))+r),-6.,6.)*p; vec3 A=.5*(texture2D(sc,u-v*.1667).rgb+texture2D(sc,u+v*.1667).rgb), B=A*.5+.25*(texture2D(sc,u-v*.5).rgb+texture2D(sc,u+v*.5).rgb); float l=lu(B); return l<lo||l>hi?A:B; }
      float lin(float z){ return nf.x*nf.y/(nf.y-z*(nf.y-nf.x)); }
      vec3 tone(vec3 x){ x*=uEx; x=mat3(.597,.076,.028,.355,.908,.134,.048,.016,.838)*x; vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.432951)+.238081; x=a/b; return clamp(mat3(1.605,-.102,-.003,-.531,1.108,-.073,-.074,-.006,1.076)*x,0.,1.); }
      void main(){ vec2 u=vUv, c0=u-.5; float r2=dot(c0,c0);
        if(fx2.x>0.) u+=vec2(sin(u.y*90.+uT*13.),cos(u.x*70.+uT*11.))*.0011*fx2.x*smoothstep(0.,.3,r2+.1);
        float z=texture2D(dep,u).r, dl=lin(z);
        #ifdef AA
        vec3 c=aa(u);
        #else
        vec3 c=texture2D(sc,u).rgb;
        #endif
        #if TAPS>0
        if(uTap>0){ vec4 w=inv*vec4(u*2.-1.,z*2.-1.,1.); vec4 p=prv*vec4(w.xyz/w.w,1.); vec2 v=(u-(p.xy/p.w*.5+.5))*.55; v*=smoothstep(50.,160.,dl); float vl=length(v); v*=min(1.,.03/max(vl,1e-5)); float n=1.; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); for(int i=0;i<TAPS;i++){ vec2 q=u-v*(float(i)+j)/float(TAPS); float k=step(60.,lin(texture2D(dep,q).r)); c+=texture2D(sc,q).rgb*k; n+=k; } c/=n; }
        #endif
        #ifdef CA
        vec2 ca=c0*r2*.011; float kr=step(60.,dl); c.r=mix(c.r,texture2D(sc,u+ca).r,.6*kr); c.b=mix(c.b,texture2D(sc,u-ca).b,.6*kr);
        #endif
        vec2 cp=uCp; float ja=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283; vec4 q=texture2D(cl,u)*.28; for(int i=0;i<6;i++){ float t=ja+float(i)*1.047; q+=texture2D(cl,u+vec2(cos(t),sin(t))*cp*(.7+.75*float(i&1)))*.12; } float nr=mix(smoothstep(45.,220.,dl),1.,uCov); c=mix(c,c*q.a+q.rgb,nr);
        c+=texture2D(sh,u).rgb+texture2D(bl,u).rgb*.13; 
        float fr=fx.y; if(fr>0.){ float ic=texture2D(uD,vUv*vec2(uAsp,1.)*1.3).b; float e=smoothstep(.62-fr*.5,.8-fr*.2,length(c0*vec2(1.,1.1))*1.25+ic*.35-.12); c=mix(c,vec3(.72,.86,1.)*(.35+ic*.7),e*.85*min(1.,fr*1.6)); }
        c=mix(c,uShad*2.2+c*.35,fx.z*.5); c=tone(c); float l=dot(c,vec3(.3,.59,.11)); c+=(uTone-.5)*.16*smoothstep(.25,.95,l)+(uShad-dot(uShad,vec3(.333)))*.5*smoothstep(.5,.0,l); c=mix(vec3(l),c,1.12-fx.w*.75); c*=1.-r2*.62; c=mix(c,vec3(.8,.06,.03)*(l+.25),fx.x*smoothstep(.05,.45,r2)*.8); c=mix(c,vec3(1.),fx2.y);
        c=pow(max(c,0.),vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*91.,vec2(12.98,78.23)))*43758.5)-.5)*.013; gl_FragColor=vec4(c,1.); }`,
      { sc: { value: N }, cl: { value: N }, bl: { value: N }, sh: { value: N }, dep: { value: N }, uD: { value: N }, inv: { value: new THREE.Matrix4() }, prv: { value: new THREE.Matrix4() }, cam: { value: new THREE.Vector3() }, uTone: { value: new THREE.Color(.55, .5, .42) }, uShad: { value: new THREE.Color(.04, .06, .09) }, fx: { value: new THREE.Vector4() }, fx2: { value: new THREE.Vector4() }, uT: U.uT, uEx: { value: 1 }, uCov: { value: 0 }, uAsp: { value: 1 }, uRes: { value: new THREE.Vector2() }, uTap: { value: 9 }, uCp: { value: new THREE.Vector2() }, nf: { value: new THREE.Vector2(2, 30000) } }, { TAPS: 3 });
  }
  setQuality(name) { const q = this.q = TIERS[name], f = this.finM; this.tier = name; this.cloudM.defines.STEPS = q.steps; this.cloudM.needsUpdate = true; f.defines = { TAPS: q.blur }; if (!q.msaa) f.defines.AA = 1; for (const m of [this.cloudM, this.terM]) { if (q.lite) m.defines.LITE = 1; else delete m.defines.LITE; m.needsUpdate = true; } if (name === 'high') f.defines.CA = 1; f.needsUpdate = true; this.wat.material.dispose(); this.wat.material = this.mkWater(q.refl); const s = this.sun; s.castShadow = !!q.shadow; if (q.shadow) { s.shadow.mapSize.set(q.shadow, q.shadow); if (s.shadow.map) { s.shadow.map.dispose(); s.shadow.map = null; } } this.scale = 1; this.fxl = 0; this.effects(0); this.resize(); }
  // effects ladder: 0 everything, 4 the bare flight. Dials only, so nothing recompiles mid-flight
  effects(l) { const q = this.q; this.fxl = l; this.finM.uniforms.uTap.value = l < 1 ? 9 : 0; this.uRef.value = l < 1 ? 99 : l < 2 ? 5 : 0; this.cloudM.uniforms.uStep.value = Math.max(7, Math.round(q.steps * [1, 1, .7, .55, .5][l])); this.noShafts = l > 1; this.r.shadowMap.autoUpdate = l < 3; this.sun.shadow.intensity = l < 3 ? 1 : 0; this.noCloud = l > 3; this.hudSkip = l > 2; }
  // draw one of everything out of sight while loading, so nothing has to be prepared mid-fight
  warm(list) { const G = new THREE.Group(), g = new THREE.BoxGeometry(1, 1, 1); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(72).fill(1), 3)); list.forEach(m => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.castShadow = true; G.add(q); }); G.position.copy(this.cam.position); G.position.y -= 400; this.scene.add(G); this.render(.001); this.scene.remove(G); g.dispose(); }
  // time real frames on this device, reading back a pixel so the clock is honest
  clock() { const gl = this.r.getContext(), px = this._px || (this._px = new Uint8Array(4)), a = performance.now(); this.render(.001); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return performance.now() - a; }
  resize() {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, this.q.dpr) * this.scale; this.r.setPixelRatio(1); const W = this.W = Math.max(2, w * d | 0), H = this.H = Math.max(2, h * d | 0); this.r.setSize(W, H, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    (this.rts || []).forEach(t => { t.depthTexture && t.depthTexture.dispose(); t.dispose(); }); const hf = { type: THREE.HalfFloatType, depthBuffer: false }, D = (k, o = hf) => new THREE.WebGLRenderTarget(Math.max(2, W / k | 0), Math.max(2, H / k | 0), o);
    this.main = D(1, { type: THREE.HalfFloatType, samples: this.q.msaa }); this.main.depthTexture = new THREE.DepthTexture(this.main.width, this.main.height, THREE.UnsignedIntType); this.cl = D(this.q.div); this.b = [D(4), D(8), D(16), D(32)]; this.u = [D(4), D(8), D(16)]; this.sh = D(4); this.rts = [this.main, this.cl, ...this.b, ...this.u, this.sh]; this.finM.uniforms.uAsp.value = w / h; this.fresh = true; this._clr = 0;
  }
  setWorld(H, w) { // w = theatre look, see data.js
    const el = w.sun[0] * Math.PI / 180, az = w.sun[1] * Math.PI / 180, S = U.uSun.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); const C = (u, v, k = 1) => u.value.set(v).multiplyScalar(k); this.sunDir = S;
    C(U.uSunC, w.sunC, w.sunK); C(U.uAmb, w.amb, w.ambK); C(U.uGnd, w.gnd, w.ambK * .6); U.uAir.value.set(w.fog[0], w.fog[1], w.sea); C(U.uAirC, w.airC || '#fff'); U.uCloudSh.value = w.cloudSh ?? .4; U.uWind.value.set(...(w.wind || [12, 8]));
    const s = this.skyM.uniforms; s.uR.value.set(...(w.ray || [5.8, 13.5, 33.1])); s.uM.value.set(...(w.mie || [1, 1, 1, 8])); const o = new THREE.Color(w.over || '#888'); s.uOver.value.set(o.r, o.g, o.b, w.overK || 0); s.uE.value = w.skyE || 20; this.pass(this.skyM, this.skyT); this.dome.material.uniforms.uStars.value = w.stars || 0; this.dome.material.uniforms.uDisc.value = 1 - (w.overK || 0);
    const old = this.env; this.env = this.pm.fromEquirectangular(this.skyT.texture); this.scene.environment = this.env.texture; this.scene.environmentIntensity = w.envK || 1; old && old.dispose(); this.sun.color.set(w.sunC); this.sun.intensity = w.sunK * 1.15; this.hemi.color.set(w.amb); this.hemi.groundColor.set(w.gnd); this.hemi.intensity = w.ambK * .5;
    const t = this.terU; C(t.rock, w.rock[0]); C(t.rock2, w.rock[1]); C(t.flat_, w.flat[0]); C(t.flat2, w.flat[1]); C(t.snow, w.snowC || '#fff'); t.uSnow.value.set(...w.snow); t.uStrata.value = w.strata || 0; t.uHot.value = w.hot || 0; t.uSea.value = w.sea;
    const k = this.watU; C(k.deep, w.deep || '#04222c'); C(k.shal, w.shal || '#1b7a78'); C(k.uRock, w.rock[0]); k.uSea.value = w.sea; k.uChop.value = w.chop ?? 1; k.uLava.value = w.lava ? 1 : 0; this.wat.visible = !w.dry;
    const c = this.cloudM.uniforms; c.uLay.value.set(...w.cloud); c.uLow.value = w.patch ?? .5; C(c.uCol, w.cloudC || '#fff'); const f = this.finM.uniforms; f.uTone.value.set(w.warm || '#a08060'); f.uShad.value.set(w.cool || '#101a26'); f.uEx.value = w.exp || 1; this.bakeLight(H, S); this.fresh = true;
  }
  render(dt) {
    const r = this.r, cam = this.cam, q = this.q; r.info.reset(); U.uT.value += dt; cam.updateMatrixWorld(); const e = cam.matrixWorld.elements, p = cam.position; let fx = -e[8], fs = e[10]; const fl = Math.hypot(fx, fs) || 1; this._fx = fx / fl; this._fs = fs / fl; this._tan = Math.tan(cam.fov * Math.PI / 360) * Math.max(cam.aspect, 1) * 1.25; this.placeTerrain(p.x, -p.z);
    this.wat.position.set(Math.round(p.x / 400) * 400, this.watU.uSea.value, Math.round(p.z / 400) * 400 - 4800); if (this.wat.visible && !this.watU.uLava.value) this.pass(this.waveM, this.waveT);
    const J = U.uJet.value, S = U.uSun.value; this.sun.target.position.copy(J); this.sun.position.copy(J).addScaledVector(S, 130);
    r.setRenderTarget(this.main); r.clear(); r.render(this.scene, cam); const vp = this._vp || (this._vp = new THREE.Matrix4()), inv = this.finM.uniforms.inv.value; vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); inv.copy(vp).invert(); if (this.fresh) { this.prev.copy(vp); this.fresh = false; }
    const sc = this.main.texture, dp = this.main.depthTexture, c = this.cloudM.uniforms; c.uDep.value = dp; c.uInv.value.copy(inv); c.uCam.value.copy(p); c.uPx.value.set(1 / this.cl.width, 1 / this.cl.height); if (this.noCloud) { if (!this._clr) { r.setRenderTarget(this.cl); r.setClearColor(0, 1); r.clear(); this._clr = 1; } } else { this._clr = 0; this.pass(this.cloudM, this.cl); }
    let src = sc, sw = this.W, sh = this.H; for (let i = 0; i < 4; i++) { const u = this.dnM.uniforms; u.a.value = src; u.px.value.set(1 / sw, 1 / sh); u.th.value = i ? 0 : 1.1; this.pass(this.dnM, this.b[i]); src = this.b[i].texture; sw = this.b[i].width; sh = this.b[i].height; }
    for (let i = 2; i >= 0; i--) { const u = this.upM.uniforms; u.a.value = i === 2 ? this.b[3].texture : this.u[i + 1].texture; u.b.value = this.b[i].texture; const t = i === 2 ? this.b[3] : this.u[i + 1]; u.px.value.set(1 / t.width, 1 / t.height); this.pass(this.upM, this.u[i]); }
    const f = this.finM.uniforms, v = this._v || (this._v = new THREE.Vector3()); v.copy(p).addScaledVector(S, 9000).project(cam); f.uRes.value.set(1 / this.W, 1 / this.H); const on = q.shafts && !this.noShafts && v.z < 1 && Math.abs(v.x) < 1.6 && Math.abs(v.y) < 1.6; if (on) { const u = this.shM.uniforms; u.a.value = this.b[0].texture; u.cl.value = this.cl.texture; u.dep.value = dp; u.s.value.set(v.x * .5 + .5, v.y * .5 + .5, .3 * Math.max(0, 1 - Math.max(Math.abs(v.x), Math.abs(v.y)) / 1.6)); this.pass(this.shM, this.sh); } else if (this._shOn !== false) { r.setRenderTarget(this.sh); r.clear(); } this._shOn = !!on;
    f.uCp.value.set(1.15 / this.cl.width, 1.15 / this.cl.height); f.sc.value = sc; f.cl.value = this.cl.texture; f.bl.value = this.u[0].texture; f.sh.value = this.sh.texture; f.dep.value = dp; f.prv.value.copy(this.prev); const x = this.fx; f.fx.value.set(x.hurt, x.ice, x.sand, x.slow); f.fx2.value.set(x.heat, x.white, 0, 0); const la = c.uLay.value; f.uCov.value = p.y > la.x && p.y < la.y ? .8 : 0;
    this.pass(this.finM, null); this.prev.copy(vp); U.uFlash.value *= Math.exp(-dt * 7); c.uBolt.value.w *= Math.exp(-dt * 6);
  }
}
