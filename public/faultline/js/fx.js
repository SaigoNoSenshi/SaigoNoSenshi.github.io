'use strict';
/* Particles, weather, skid marks and the post-processing chain */
class Particles {
  constructor(max = 1500) {
    this.max = max; this.n = 0; this.head = 0; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.aP = A('iP', 3); this.aV = A('iV', 3); this.aD = A('iD', 4); this.aC = A('iC', 4);
    this.p = Array.from({ length: max }, () => ({ life: 0 }));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...FogU, uH: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide,
      vertexShader: `attribute vec3 iP,iV;attribute vec4 iD,iC;varying vec2 vU;varying vec4 vC;varying float vAdd,vS;varying vec3 vFV;
        void main(){vU=position.xy;vC=iC;vAdd=iD.z;vS=iD.y;vec4 m=viewMatrix*vec4(iP,1.);vec3 vv=(viewMatrix*vec4(iV,0.)).xyz;float sz=iD.x;
        vec2 dir=vec2(0.,1.);float len=1.;if(iD.w>0.){float l=length(vv.xy);if(l>.01)dir=vv.xy/l;len=1.+l*iD.w/max(sz,.01);}else{float a=iD.y*6.283;dir=vec2(cos(a),sin(a));}
        vec2 sd=vec2(-dir.y,dir.x);m.xy+=sd*position.x*sz+dir*position.y*sz*len;vFV=m.xyz;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `varying vec2 vU;varying vec4 vC;varying float vAdd,vS;varying vec3 vFV;uniform vec3 uFogC;uniform vec4 uFogP;${GLSL_NOISE}
        void main(){float r=length(vU);float a=smoothstep(1.,.15,r);if(vAdd<.5){float n=fbm(vU*1.6+vS*31.);a*=smoothstep(.18,.75,n*(1.35-r*.55));}
        a*=vC.a;float d=length(vFV);float f=1.-exp(-d*d*uFogP.x*uFogP.x);a*=smoothstep(.5,3.,-vFV.z);vec3 c=vAdd>.5?vC.rgb*(1.-f*.7):mix(vC.rgb,uFogC,f);gl_FragColor=vec4(c*a,a*(1.-vAdd));}`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 10; g.instanceCount = 0;
  }
  /* o: pos, vel, size, grow, life, color [r,g,b], alpha, add 0/1, stretch, grav, drag */
  add(x, y, z, vx, vy, vz, size, grow, life, r, g, b, a, add = 0, stretch = 0, grav = 0, drag = 0) { const q = this.p[this.head]; this.head = (this.head + 1) % this.max; q.x = x; q.y = y; q.z = z; q.vx = vx; q.vy = vy; q.vz = vz; q.s = size; q.gr = grow; q.life = q.L = life; q.r = r; q.g = g; q.b = b; q.a = a; q.add = add; q.st = stretch; q.gv = grav; q.dr = drag; q.sd = Math.random(); }
  update(dt) {
    let k = 0; const P = this.aP.array, V = this.aV.array, D = this.aD.array, C = this.aC.array;
    for (const q of this.p) { if (q.life <= 0) continue; q.life -= dt; if (q.life <= 0) continue; const d = Math.exp(-q.dr * dt); q.vx *= d; q.vz *= d; q.vy = q.vy * d - q.gv * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.s += q.gr * dt; const t = q.life / q.L, fade = Math.min(1, t * 1.6) * Math.min(1, (1 - t) * 9 + (q.add ? 1 : .0));
      P[k * 3] = q.x; P[k * 3 + 1] = q.y; P[k * 3 + 2] = q.z; V[k * 3] = q.vx; V[k * 3 + 1] = q.vy; V[k * 3 + 2] = q.vz; D[k * 4] = q.s; D[k * 4 + 1] = q.sd; D[k * 4 + 2] = q.add; D[k * 4 + 3] = q.st; C[k * 4] = q.r; C[k * 4 + 1] = q.g; C[k * 4 + 2] = q.b; C[k * 4 + 3] = q.a * fade; k++; }
    this.g.instanceCount = k; for (const a of [this.aP, this.aV, this.aD, this.aC]) { a.updateRange.count = k * a.itemSize; a.needsUpdate = true; }
  }
  clear() { for (const q of this.p) q.life = 0; this.g.instanceCount = 0; }
  sparks(p, v, n = 10, sp = 12, col = [6, 3, .9]) { for (let i = 0; i < n; i++) this.add(p.x, p.y, p.z, v.x * .7 + (Math.random() - .5) * sp, v.y * .7 + Math.random() * sp * .7, v.z * .7 + (Math.random() - .5) * sp, .025 + Math.random() * .03, 0, .25 + Math.random() * .55, col[0], col[1], col[2], 1, 1, .035, 20, .6); }
  smoke(p, v, n, size, c = [.6, .6, .62], a = .35, life = 1.2) { for (let i = 0; i < n; i++) this.add(p.x + (Math.random() - .5) * size, p.y + Math.random() * size * .4, p.z + (Math.random() - .5) * size, v.x + (Math.random() - .5) * 3, v.y + Math.random() * 2.5, v.z + (Math.random() - .5) * 3, size * (.5 + Math.random() * .5), size * 1.8, life * (.6 + Math.random() * .7), c[0], c[1], c[2], a, 0, 0, -.6, 1.4); }
  fire(p, n, size, sp = 9) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, u = Math.random(); this.add(p.x, p.y, p.z, Math.cos(a) * sp * u, sp * (.3 + Math.random()), Math.sin(a) * sp * u, size * (.5 + Math.random() * .7), size * 1.1, .35 + Math.random() * .6, 5, 1.7 + Math.random(), .3, .75, 1, 0, -3, 1.6); } }
  explode(p, k = 1) { this.lastBoom = new V3(p.x, p.y + 2, p.z); this.fire(p, 26 * k | 0, 1.5 * k, 16 * k); this.sparks(p, { x: 0, y: 6, z: 0 }, 40, 34); this.smoke(p, { x: 0, y: 4, z: 0 }, 16, 2.4 * k, [.09, .08, .08], .75, 2.4); this.add(p.x, p.y + 1, p.z, 0, 0, 0, 3.4 * k, 12, .13, 4, 2.3, 1.1, .5, 1); }
}

class Weather {
  constructor(kind, n) {
    this.kind = kind; const K = { rain: { v: [2, -46, 0], box: 46, w: .009, st: .02, c: [.75, .82, .95, .3] }, snow: { v: [-9, -7, 3], box: 52, w: .045, st: .006, c: [1, 1, 1, .85] }, ash: { v: [3, -3, 2], box: 56, w: .05, st: .004, c: [.55, .3, .22, .7] }, bubble: { v: [1.2, 3.4, .6], box: 44, w: .035, st: .003, c: [.75, 1, 1, .5] }, ember: { v: [9, 5, -4], box: 56, w: .035, st: .012, c: [7, 1.9, .35, .9] }, dust: { v: [17, 0, 6], box: 60, w: .03, st: .012, c: [.9, .72, .5, .35] } }[kind]; this.k = K;
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const s = new Float32Array(n * 3); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('seed', new THREE.InstancedBufferAttribute(s, 3)); g.instanceCount = n;
    this.off = new V3(); this.u = { uOff: { value: this.off }, uCam: { value: new V3() }, uSt: { value: new V3() }, uB: { value: K.box }, uW: { value: K.w }, uC: { value: new THREE.Vector4(...K.c) }, uDim: { value: 1 }, uLW: FogU.uLW, uLC: FogU.uLC };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: `attribute vec3 seed;uniform vec3 uOff,uCam,uSt;uniform float uB,uW;uniform vec4 uLW[8];uniform vec3 uLC[8];varying vec3 vL;varying float vA;varying vec2 vU;
      void main(){vec3 p=mod(seed*uB+uOff-uCam,uB)-uB*.5;vec3 w=uCam+p;vL=vec3(0.);for(int i=0;i<6;i++){vec3 q=uLW[i].xyz-w;float a=max(0.,1.-dot(q,q)/max(1.,uLW[i].w*uLW[i].w*.55));vL+=uLC[i]*a*a;}vec4 a=viewMatrix*vec4(w,1.);vec4 b=viewMatrix*vec4(w-uSt,1.);vec2 d=b.xy/max(.3,-b.z)-a.xy/max(.3,-a.z);d=length(d)>1e-5?normalize(d):vec2(0.,1.);vec4 m=mix(a,b,position.y);float wd=uW*(.6+seed.x);m.xy+=vec2(-d.y,d.x)*position.x*wd;m.xy+=d*(position.y-.5)*wd*2.;vU=vec2(position.x,position.y);vA=smoothstep(uB*.5,uB*.2,length(p))*smoothstep(.8,3.5,-m.z);gl_Position=projectionMatrix*m;}`, fragmentShader: `uniform vec4 uC;uniform float uDim;varying vec3 vL;varying float vA;varying vec2 vU;void main(){float e=(1.-abs(vU.x))*smoothstep(0.,.25,vU.y)*smoothstep(1.,.75,vU.y);float lb=dot(vL,vec3(.33));gl_FragColor=vec4(uC.rgb*(.75+vL*.5),min(1.,uC.a*vA*e*uDim*(.8+lb*.7)));}` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 11;
  }
  update(dt, cam, cv, dim) { const v = this.k.v; this.off.x += v[0] * dt; this.off.y += v[1] * dt; this.off.z += v[2] * dt; const B = this.k.box; for (const a of ['x', 'y', 'z']) this.off[a] = ((this.off[a] % B) + B) % B; this.u.uCam.value.copy(cam); this.u.uSt.value.set(v[0], v[1], v[2]).sub(cv).multiplyScalar(this.k.st).clampLength(.05, 3.2); this.u.uDim.value = dim; }
}

class Skids {
  constructor(max = 420) { this.max = max; this.i = 0; this.pos = new Float32Array(max * 12); this.al = new Float32Array(max * 4); const g = this.g = new THREE.BufferGeometry(), idx = []; for (let i = 0; i < max; i++) idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('al', new THREE.BufferAttribute(this.al, 1)); g.setIndex(idx); this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide, vertexShader: 'attribute float al;varying float v;void main(){v=al;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'varying float v;void main(){gl_FragColor=vec4(.015,.014,.014,v);}' })); this.mesh.frustumCulled = false; this.last = [null, null]; }
  put(k, p, R, a) { const w = .14, l = [p.x - R.x * w, p.y - R.y * w, p.z - R.z * w, p.x + R.x * w, p.y + R.y * w, p.z + R.z * w], q = this.last[k]; if (q && a > .02) { if (Math.hypot(q[0] - l[0], q[2] - l[2]) < .7) return; this.pos.set(q, this.i * 12); this.pos.set(l, this.i * 12 + 6); this.al.fill(a, this.i * 4, this.i * 4 + 4); this.i = (this.i + 1) % this.max; this.g.attributes.position.needsUpdate = this.g.attributes.al.needsUpdate = true; } this.last[k] = a > .02 ? l : null; }
}

/* HDR scene -> bloom -> grade. Radial blur, chromatic split, ACES curve, vignette, grain. */
class Post {
  constructor(r) {
    this.r = r; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc.add(this.q); const vs = 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
    const M = (fs, u) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 vU;' + fs, uniforms: u, depthTest: false, depthWrite: false });
    this.bright = M('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(t,vU+o*px).rgb,vec3(14.));}c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.85,1.9,l);gl_FragColor=vec4(c,1.);}', { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.blur = M('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vU).rgb*.227;c+=(texture2D(t,vU+d*1.385).rgb+texture2D(t,vU-d*1.385).rgb)*.316;c+=(texture2D(t,vU+d*3.23).rgb+texture2D(t,vU-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t: { value: null }, d: { value: new THREE.Vector2() } });
    this.fin = M(`uniform sampler2D t,b1,b2,b3;uniform float stk,fx;uniform vec2 px;uniform float sp,ab,fl,fd,sat,tm,hurt,vg,asp;uniform vec2 ctr;uniform vec3 lift,gain;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
      void main(){vec2 d=vU-ctr;float r=length(d*vec2(asp,1.));vec2 st=d*sp*smoothstep(.12,.95,r)*.2;float j=h(vU)*.8;vec4 c0=texture2D(t,vU);
      /* cheap edge smoothing for phones, in place of multisampling */
      if(fx>.5){vec3 W=vec3(.299,.587,.114);vec3 a=min(texture2D(t,vU+vec2(-1.,-1.)*px).rgb,vec3(2.)),b=min(texture2D(t,vU+vec2(1.,-1.)*px).rgb,vec3(2.)),e=min(texture2D(t,vU+vec2(-1.,1.)*px).rgb,vec3(2.)),g=min(texture2D(t,vU+px).rgb,vec3(2.));float la=dot(a,W),lb=dot(b,W),lc=dot(e,W),ld=dot(g,W),lm=dot(min(c0.rgb,vec3(2.)),W);float mn=min(lm,min(min(la,lb),min(lc,ld))),mx=max(lm,max(max(la,lb),max(lc,ld)));if(mx-mn>max(.03,mx*.13)){vec2 dr=vec2(-((la+lb)-(lc+ld)),(la+lc)-(lb+ld));float k=max((la+lb+lc+ld)*.03,.008);dr=clamp(dr/(min(abs(dr.x),abs(dr.y))+k),-6.,6.)*px;c0.rgb=.5*(texture2D(t,vU-dr*.17).rgb+texture2D(t,vU+dr*.17).rgb);}}
      vec3 c=c0.rgb;
      /* the player's car is tagged in alpha: it stays sharp and never smears into the background */
      if(sp>.01){float w=1.;for(int i=1;i<8;i++){float k=(float(i)-1.+j)/7.;vec4 q=texture2D(t,vU-st*k);float a=step(.6,q.a);c+=q.rgb*a;w+=a;}c=mix(c0.rgb,c/w,smoothstep(.45,.75,c0.a));}
      if(ab>.001){float m=.8*(1.-clamp(sp*2.5,0.,1.));vec2 o=d*r*ab;c.r=mix(c.r,texture2D(t,vU+o).r,m);c.b=mix(c.b,texture2D(t,vU-o).b,m);}
      c+=texture2D(b1,vU).rgb*.42+texture2D(b2,vU).rgb*.5;c+=texture2D(b3,vU).rgb*vec3(.55,.75,1.)*stk;c+=fl*vec3(1.,.93,.85);c=c*gain+lift;c=aces(c*.92);
      c=mix(c,c*c*(3.-2.*c),.28);float l=dot(c,vec3(.2126,.7152,.0722));c*=mix(vec3(.9,.985,1.1),vec3(1.05,1.,.93),smoothstep(.06,.62,l));c=mix(vec3(l),c,sat);c=mix(c,vec3(l*1.1+.12,l*.2,l*.14),hurt*smoothstep(.25,.95,r));
      c*=1.-vg*smoothstep(.35,1.25,r);c=pow(c,vec3(1./2.2));c+=(h(vU*1.7)-.5)*.028;gl_FragColor=vec4(c*fd,1.);}`, { t: { value: null }, b1: { value: null }, b2: { value: null }, b3: { value: null }, stk: { value: 0 }, fx: { value: 0 }, px: { value: new THREE.Vector2() }, sp: { value: 0 }, ab: { value: 0 }, fl: { value: 0 }, fd: { value: 1 }, sat: { value: 1.08 }, tm: { value: 0 }, hurt: { value: 0 }, vg: { value: .55 }, asp: { value: 1 }, ctr: { value: new THREE.Vector2(.5, .52) }, lift: { value: new V3() }, gain: { value: new V3(1, 1, 1) } });
    this.u = this.fin.uniforms; this.bloom = true;
  }
  size(w, h, samples) {
    for (const k of ['rt', 'a', 'b', 'c', 'd', 's1', 's2']) this[k]?.dispose(); const gl2 = this.r.capabilities.isWebGL2, type = this.r.extensions.has('EXT_color_buffer_float') || this.r.extensions.has('EXT_color_buffer_half_float') ? THREE.HalfFloatType : THREE.UnsignedByteType, o = { type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.type = type; this.s1 = new THREE.WebGLRenderTarget(Math.max(1, w >> 3), Math.max(1, h >> 3), o); this.s2 = this.s1.clone();
    this.rt = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, samples: gl2 ? samples : 0 }); const q = Math.max(1, w >> 2), z = Math.max(1, h >> 2), e = Math.max(1, w >> 4), f = Math.max(1, h >> 4); this.a = new THREE.WebGLRenderTarget(q, z, o); this.b = new THREE.WebGLRenderTarget(q, z, o); this.c = new THREE.WebGLRenderTarget(e, f, o); this.d = new THREE.WebGLRenderTarget(e, f, o); this.w = w; this.h = h; this.u.px.value.set(1 / w, 1 / h); this.u.fx.value = samples ? 0 : 1; this.u.asp.value = w / h;
  }
  pass(m, to) { this.q.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  render(scene, cam) {
    const r = this.r; if (scene.userData.pre) scene.userData.pre(r, cam); this.fn = (this.fn || 0) + 1; if (GFX.shEvery > 1) { r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = this.fn % GFX.shEvery === 0; } else if (!this.lockSh) r.shadowMap.autoUpdate = true; r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam); const B = this.blur.uniforms;
    if (this.bloom) { this.bright.uniforms.t.value = this.rt.texture; this.bright.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.bright, this.a); for (let i = 0; i < 2; i++) { B.t.value = this.a.texture; B.d.value.set((1 + i) / this.a.width, 0); this.pass(this.blur, this.b); B.t.value = this.b.texture; B.d.value.set(0, (1 + i) / this.a.height); this.pass(this.blur, this.a); } B.t.value = this.a.texture; B.d.value.set(1 / this.c.width, 0); this.pass(this.blur, this.c); B.t.value = this.c.texture; B.d.value.set(0, 1 / this.c.height); this.pass(this.blur, this.d); B.t.value = this.d.texture; B.d.value.set(2 / this.c.width, 0); this.pass(this.blur, this.c); B.t.value = this.c.texture; B.d.value.set(0, 2 / this.c.height); this.pass(this.blur, this.d); }
    else { r.setRenderTarget(this.a); r.clear(); r.setRenderTarget(this.d); r.clear(); }
    if (this.bloom && GFX.streaks) { const w = this.s1.width; B.t.value = this.a.texture; B.d.value.set(2 / w, 0); this.pass(this.blur, this.s1); B.t.value = this.s1.texture; B.d.value.set(5 / w, 0); this.pass(this.blur, this.s2); B.t.value = this.s2.texture; B.d.value.set(11 / w, 0); this.pass(this.blur, this.s1); this.u.b3.value = this.s1.texture; this.u.stk.value = .2; } else this.u.stk.value = 0;
    this.u.t.value = this.rt.texture; this.u.b1.value = this.a.texture; this.u.b2.value = this.d.texture; this.u.tm.value = (performance.now() / 1000) % 10; this.pass(this.fin, null);
  }
}
