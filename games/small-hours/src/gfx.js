// Renderer, the one shared "painted miniature" material, and the lens (soft focus, bloom, grain).
import * as T from 'three'
export const MAXR = 10
export const U = {
  uT: { value: 0 }, uRmin: { value: [] }, uRmax: { value: [] }, uRlamp: { value: [] }, uRcol: { value: [] },
  uAmb: { value: new T.Color(.5, .6, .7) }, uFP: { value: 0 }, uWater: { value: -99 }, uFlash: { value: 0 }, uInv: { value: new T.Matrix4() },
}
for (let i = 0; i < MAXR; i++) {
  U.uRmin.value.push(new T.Vector3(99, 99, 99)); U.uRmax.value.push(new T.Vector3(99, 99, 99)); U.uRlamp.value.push(new T.Vector3()); U.uRcol.value.push(new T.Color(0, 0, 0))
}
const VHEAD = `
attribute vec3 col2;attribute vec4 props;attribute float ao;
varying vec3 vLp,vLn,vC2,vWp,vMp;varying vec4 vPr;varying float vAo;uniform mat4 uInv;
`
// jointed figures: shoulders, elbows, neck and jaw turn in the vertex shader
const RIG = `
attribute vec4 rig;uniform vec3 uJ[4];uniform vec4 uQ[5];uniform float uJaw;
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void pose(inout vec3 p,inout vec3 n){
 if(rig.x!=0.){int s=rig.x<0.?0:1;if(rig.y>.5){p=qr(uQ[2+s],p-uJ[2+s])+uJ[2+s];n=qr(uQ[2+s],n);}p=qr(uQ[s],p-uJ[s])+uJ[s];n=qr(uQ[s],n);}
 if(rig.w>0.){p.y-=rig.w*uJaw*.026;p.z-=rig.w*uJaw*.007;}
 if(rig.z>0.){vec4 q=normalize(mix(vec4(0.,0.,0.,1.),uQ[4],rig.z));vec3 c=vec3(0.,1.31,-.01);p=qr(q,p-c)+c;n=qr(q,n);}
}
`
const FHEAD = `
varying vec3 vLp,vLn,vC2,vWp,vMp;varying vec4 vPr;varying float vAo;
uniform float uT,uFP,uWater,uFlash,uSel,uGhost;uniform vec3 uAmb,uTint;uniform mat4 uInv;
uniform vec3 uRmin[${MAXR}],uRmax[${MAXR}],uRlamp[${MAXR}],uRcol[${MAXR}];
#ifdef FACE
uniform sampler2D uFace;
#endif
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)*7.);p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ln(float d,float w){float a=fwidth(d)*.8;return 1.-smoothstep(w-a,w+a,abs(d));}
float st(float e,float x){float a=fwidth(x)*.8+1e-5;return smoothstep(e-a,e+a,x);}
`
const PATTERN = `
float rough=vPr.x,metal=vPr.y,pat=floor(vPr.z+.5),emis=vPr.w;
vec3 an=abs(vLn);vec2 uv=an.y>.6?vLp.xz:(an.x>an.z?vec2(vLp.z,vLp.y):vLp.xy);
vec3 c=diffuseColor.rgb,c2=vC2;float bump=0.;
float nz=n3(vLp*vec3(9.,9.,9.)),nf=n3(vLp*vec3(60.,60.,60.));
if(pat==1.||pat==17.){vec2 q=pat==1.?uv:uv.yx;float w=.15,id=floor(q.y/w),sh=h1(vec2(id,3.))*3.,j=floor((q.x+sh)/1.35);float g=n3(vec3(q.x*3.,q.y*46.,id*7.+j));
 c=mix(c,c2,h1(vec2(id,j))*.55+g*.4);float s=max(ln(mod(q.y,w)-w*.5+w*.5*sign(mod(q.y,w)-w*.5),.004),0.);s=max(s,1.-smoothstep(.003,.007,min(mod(q.y,w),w-mod(q.y,w))));s=max(s,1.-smoothstep(.002,.006,abs(mod(q.x+sh,1.35)-.003)));c*=1.-.62*s;rough+=.15*g;}
else if(pat==2.){vec2 q=uv/.34,f=fract(q)-.5;vec2 a=abs(f);float r=length(a-.5),d=length(f);float star=a.x+a.y-.26-.11*cos(atan(f.y,f.x)*8.);
 float m=st(.36,r)-st(.43,r);m=max(m,1.-st(0.,star));m=max(m,1.-st(.12,r));c=mix(c,c2,m*.92);c=mix(c,c2*.45,(1.-st(.075,d)));float gr=max(ln(f.x-.5*sign(f.x),.008),ln(f.y-.5*sign(f.y),.008));c*=1.-.35*gr;c*=.93+.14*h1(floor(q));rough-=.12;}
else if(pat==3.){vec2 q=uv/.32;float k=mod(floor(q.x)+floor(q.y),2.);c=mix(c,c2,k);vec2 f=fract(q);float gr=1.-st(.012,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));c*=1.-.4*gr;c*=.94+.12*h1(floor(q));}
else if(pat==4.){float s=abs(fract(uv.x/.2)-.5);c=mix(c,c2,(1.-st(.1,s))*.4);vec2 q=vec2(uv.x/.2,uv.y/.2);q.y+=.5*mod(floor(q.x),2.);vec2 f=fract(q)-.5;float a=atan(f.y,f.x);float l=length(f*vec2(1.,.8));c=mix(c,c2,(1.-st(.15+.05*cos(a*5.),l))*.75);}
else if(pat==5.){float w=.13,x=mod(uv.x,w);float s=1.-smoothstep(.003,.009,min(x,w-x));float g=n3(vec3(uv.x*50.,uv.y*3.,floor(uv.x/w)));c=mix(c,c2,g*.45+.3*h1(vec2(floor(uv.x/w),1.)));c*=1.-.55*s;}
else if(pat==6.){vec2 q=uv/.115;vec2 f=fract(q);float fr=1.-st(.075,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));float sh=n3(vec3(floor(q)*3.1,1.)+vec3(f*2.2,0.))*.6+h1(floor(q))*.4;vec3 pearl=mix(vec3(.62,.72,.70),vec3(.95,.86,.80),sh);pearl=mix(pearl,vec3(.72,.66,.86),.35*n3(vec3(q*1.7,4.)));
 c=mix(pearl*c,c2,fr);emis*=(1.-fr)*(.55+.6*sh);rough=mix(.28,.6,fr);}
else if(pat==7.){vec2 q=uv/vec2(.56,.28);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float s=1.-smoothstep(.02,.07,min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y)));c=mix(c,c2,h1(floor(q))*.5+nz*.5);c*=1.-.45*s;}
else if(pat==8.){float s=sin(uv.x*52.);c*=.72+.28*s;c=mix(c,c2,smoothstep(.55,.8,nz)*.7);}
else if(pat==9.){vec2 q=uv/.075;vec2 i=floor(q),f=fract(q)-.5;float k=mod(i.x+i.y,2.);float a=k>.5?f.y:f.x,b=k>.5?f.x:f.y;c=mix(c,c2,h1(i)*.55);c*=.5+.5*sqrt(max(0.,1.-3.2*a*a))*(1.-.5*abs(b));}
else if(pat==10.){c=mix(c,c2,smoothstep(.35,.8,nz*.6+n3(vLp*2.3)*.5)*.5);}
else if(pat==11.){float s=n3(vLp*70.);c=mix(c,c2,step(.72,s)*.8);c=mix(c,vec3(.05),step(.8,n3(vLp*61.+9.))*.6);rough-=.15;}
else if(pat==12.){vec2 q=uv/.3;vec2 f=abs(fract(q)-.5);float d=f.x+f.y;c=mix(c,c2,(st(.36,d)-st(.44,d)));c=mix(c,c2,1.-st(.12,d));c*=.85+.3*nf;rough=1.;}
else if(pat==13.){float s=sin(uv.x*38.+sin(uv.y*3.)*.6);c*=.62+.42*s*s+.1*s;c=mix(c,c2,0.);}
else if(pat==14.){vec2 q=uv/vec2(.9,.6);vec2 f=fract(q);float e=min(min(f.x,1.-f.x)*.9,min(f.y,1.-f.y)*.6);c*=1.-.4*(1.-smoothstep(.0,.008,e));vec2 r=fract(uv/.075)-.5;float rv=(1.-st(.2,length(r)))*step(e,.05)*step(.012,e);c*=1.+.25*rv;c=mix(c,c2,smoothstep(.62,.85,n3(vec3(uv*vec2(7.,2.),2.)))*.55);}
else if(pat==15.){float l=step(.45,fract(uv.y/.018))*step(.25,h1(vec2(floor(uv.x/.012),floor(uv.y/.018))));c=mix(c,c2,l*.55);}
else if(pat==16.){float g=n3(vec3(vLp.x*26.,vLp.y*3.,vLp.z*26.));c*=.84+.3*g;rough+=.1*g;c=mix(c,c*vec3(1.25,.95,.7),.25*nz);}
else if(pat==19.){ // oil paint over carved molave
 float cv=vC2.r,g=n3(vec3(vLp.x*34.,vLp.y*4.,vLp.z*34.)),b1=n3(vec3(vLp.x*50.,vLp.y*6.,vLp.z*50.)),b2=n3(vLp*vec3(7.,5.,7.)+3.);
 c*=.80+.26*b1*b2+.16*b2;c=mix(c,c*vec3(1.16,1.03,.86),.5*b2);
 float edge=cv+(nf-.5)*.30+(b2-.5)*.34-(vC2.b>.5?.45:0.);float wear=smoothstep(.66,.80,edge);vec3 wd=mix(vec3(.20,.094,.04),vec3(.36,.19,.085),g);c=mix(c,wd,wear*.85);
 c*=1.-.5*smoothstep(.1,.85,-cv);rough=mix(rough-.12*b1,.72,wear);}
else if(pat==18.){float s=fract(uv.y/.1);c*=.65+.5*s;c*=1.-.5*(1.-smoothstep(.0,.08,s));}
if(pat!=16.&&pat!=19.)c*=.9+.14*nz+.07*nf;
#ifdef FACE
float b0=n3(vec3(vLp.x*50.,vLp.y*7.,vLp.z*50.));
{vec2 fu=vec2((vLp.x+.15)/.3,(vLp.y-1.295)/.3);if(vPr.w>1.5){vec2 bu=vLn.z>0.?vec2(.5+(vLp.x+.3)/.6*.5,vLp.y/1.34):vec2((vLp.x+.3)/.6*.5,vLp.y/1.34*.5);vec4 ft=texture2D(uFace,bu);c=mix(c,ft.rgb*(.88+.16*b0),ft.a);}else if(vLn.z>.05&&vPr.w>.5&&fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.){vec4 ft=texture2D(uFace,vec2(fu.x*.5,.5+fu.y*.5));c=mix(c,ft.rgb,ft.a*smoothstep(.05,.3,vLn.z));rough=mix(rough,.32,ft.a*.5);}emis=0.;}
#endif
if(uGhost>0.){if(h1(floor(gl_FragCoord.xy*.5))<uGhost*.45)discard;c=mix(c,uTint,uGhost*.55);}
diffuseColor.rgb=c;
`
const LIGHT = `
{vec3 N=geometryNormal;vec3 mp=vMp;vec3 mn=normalize((uInv*vec4(inverseTransformDirection(N,viewMatrix),0.)).xyz);
 vec3 dc=diffuseColor.rgb*(1.-metalnessFactor*.8);float aoV=vAo;vec3 add=vec3(0.);bool in_=false;
 for(int i=0;i<${MAXR};i++){vec3 a=uRmin[i],b=uRmax[i];vec3 q=mp+mn*.03;
  if(all(greaterThan(q,a-.02))&&all(lessThan(q,b+.02))){in_=true;
   vec3 d0=max(mp-a,0.),d1=max(b-mp,0.);vec3 k=vec3(1.)-abs(mn);
   float ao=(1.-.42*k.x*exp(-d0.x*3.6))*(1.-.42*k.x*exp(-d1.x*3.6))*(1.-.5*k.y*exp(-d0.y*4.5))*(1.-.38*k.y*exp(-d1.y*3.))*(1.-.42*k.z*exp(-d0.z*3.6));aoV*=ao;
   vec3 L=uRlamp[i]-mp;float d2=dot(L,L);L/=sqrt(d2);float nl=max(dot(mn,L)*.86+.14,0.);
   vec3 V=normalize((uInv*vec4(inverseTransformDirection(geometryViewDir,viewMatrix),0.)).xyz);vec3 H=normalize(L+V);float sp=pow(max(dot(mn,H),0.),mix(90.,6.,roughnessFactor))*(1.-roughnessFactor)*1.6;
   float at=1./(1.+d2*.55);vec3 lc=uRcol[i];vec3 bn=mix(vec3(.05),diffuseColor.rgb,metalnessFactor);
   add+=lc*at*(dc*nl+sp*mix(vec3(.12),diffuseColor.rgb,metalnessFactor))*mix(1.,aoV,.5)+lc*dc*.17*aoV;
   break;}}
 reflectedLight.directDiffuse*=mix(1.,aoV,.65)*(in_?mix(1.,.0,uFP):1.);reflectedLight.directSpecular*=(in_?mix(1.,.0,uFP):1.)*aoV;
 reflectedLight.indirectDiffuse*=aoV;reflectedLight.indirectSpecular*=aoV;
 reflectedLight.indirectDiffuse+=dc*uAmb*aoV*(in_?.55:1.)*(.6+.4*mn.y);
 reflectedLight.directDiffuse+=add+dc*uFlash*vec3(.6,.75,1.)*aoV*(in_?.35:1.);
 if(uSel>0.){float rim=pow(1.-max(dot(N,geometryViewDir),0.),2.2);reflectedLight.directDiffuse+=uTint*rim*uSel*1.4;}
}`
export function uber(o = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, side: o.side || T.FrontSide })
  const u = m.userData.u = { uSel: { value: 0 }, uGhost: { value: 0 }, uTint: { value: new T.Color('#8f7dff') }, uFace: { value: o.face || null } }
  m.envMapIntensity = o.env ?? .35
  const fig = o.face !== undefined
  if (fig) Object.assign(u, { uJ: { value: [0, 1, 2, 3].map(() => new T.Vector3()) }, uQ: { value: [0, 1, 2, 3, 4].map(() => new T.Vector4(0, 0, 0, 1)) }, uJaw: { value: 0 } })
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, u); if (fig) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + RIG).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 rp=position;pose(rp,objectNormal);')
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VHEAD)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (fig ? 'transformed=rp;' : '') + 'vLp=position;vLn=normal;vC2=col2;vPr=props;vAo=ao;vWp=(modelMatrix*vec4(transformed,1.)).xyz;vMp=(uInv*vec4(vWp,1.)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + FHEAD)
      .replace('#include <color_fragment>', '#include <color_fragment>' + PATTERN)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rough,.06,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metal;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if(vPr.z>18.5||(vPr.z>15.5&&vPr.z<16.5)){float fd=vPr.z>18.5?1.:.55;float hh=(fd>.9?n3(vec3(vLp.x*55.,vLp.y*7.,vLp.z*55.))*.0017+n3(vLp*vec3(14.,9.,14.))*.0022:n3(vec3(vLp.x*18.,vLp.y*85.,vLp.z*18.))*.0023+n3(vec3(vLp.x*60.,vLp.y*9.,vLp.z*60.))*.0019)*(fd>.9?1.:.55);float fw=length(fwidth(vLp));hh*=1.-smoothstep(.004,.012,fw);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 R1=cross(sy,normal),R2=cross(normal,sx);float dt=dot(sx,R1)*faceDirection;vec3 gr=sign(dt)*(dFdx(hh)*R1+dFdy(hh)*R2);normal=normalize(abs(dt)*normal-gr);}`)
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>' + LIGHT)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*emis*vAo;')
  }
  if (o.face !== undefined) m.defines = { ...m.defines, FACE: '' }
  m.customProgramCacheKey = () => 'uber' + fig
  return m
}
const Q = new T.PlaneGeometry(2, 2)
const pass = (frag, uniforms) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: frag })
export class Gfx {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false })
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false
    r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace
    this.touch = matchMedia('(pointer:coarse)').matches
    this.scale = 1; this.cam = new T.PerspectiveCamera(30, 1, .05, 120)
    this.fs = new T.Mesh(Q); this.fs.frustumCulled = false; this.fsS = new T.Scene(); this.fsS.add(this.fs); this.fsC = new T.Camera()
    this.down = pass(`varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(min(c/8.,vec3(24.)),1.);}`, { t: { value: null }, p: { value: new T.Vector2() } })
    this.up = pass(`varying vec2 v;uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(t,v+vec2(-p.x*2.,0.)).rgb+texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v+vec2(0.,-p.y*2.)).rgb+2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(mix(texture2D(b,v).rgb,c/12.,k),1.);}`, { t: { value: null }, b: { value: null }, p: { value: new T.Vector2() }, k: { value: .6 } })
    this.fin = pass(`varying vec2 v;uniform sampler2D t,b1,b2;uniform vec4 foc;uniform float asp,time,bloom,fade,ex,sat,vig,grain;uniform vec3 wash;uniform float hudY;
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;x=a/b;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);}
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 q=(v-foc.xy)*vec2(asp>1.?asp:1.,asp>1.?1.:1./asp);float d=length(q*vec2(foc.w,1.));float m=smoothstep(foc.z,foc.z+.42,d)*smoothstep(hudY-.005,hudY+.03,v.y);
 vec3 s=texture2D(t,v).rgb,a=texture2D(b1,v).rgb,w=texture2D(b2,v).rgb;vec3 c=mix(s,a,smoothstep(0.,.55,m));c=mix(c,w,smoothstep(.5,1.,m)*.75);c+=w*bloom;
 c*=ex;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=mix(c,c*wash*1.32,.3*(1.-l));
 vec2 e=v-.5;c*=1.-vig*smoothstep(.25,.95,length(e*vec2(1.,1.05))*1.25);
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*917.+fract(time)*31.)-.5)*grain;gl_FragColor=vec4(c*fade,1.);}`,
      { t: { value: null }, b1: { value: null }, b2: { value: null }, foc: { value: new T.Vector4(.5, .5, .5, 1) }, asp: { value: 1 }, time: { value: 0 }, bloom: { value: .07 }, fade: { value: 1 }, ex: { value: 1.05 }, sat: { value: 1.08 }, vig: { value: .55 }, grain: { value: .03 }, hudY: { value: -1 }, wash: { value: new T.Color(.62, .78, .80) } })
    this.rts = []
  }
  resize(w, h) {
    this.w = w; this.h = h
    const dpr = Math.min(devicePixelRatio || 1, this.touch ? 2 : 1.75) * this.scale
    this.r.setPixelRatio(1); const W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr))
    this.r.setSize(W, H, false); this.r.domElement.style.width = w + 'px'; this.r.domElement.style.height = h + 'px'
    this.rts.forEach(r => r.dispose()); this.rts = []
    const mk = (a, b, s = 0, d = false) => { const t = new T.WebGLRenderTarget(a, b, { type: T.HalfFloatType, samples: s, depthBuffer: d }); this.rts.push(t); return t }
    this.main = mk(W, H, 4, true); this.lv = []; this.ul = []
    for (let i = 1; i <= 5; i++) this.lv.push(mk(Math.max(2, W >> i), Math.max(2, H >> i)))
    for (let i = 1; i <= 4; i++) this.ul.push(mk(Math.max(2, W >> i), Math.max(2, H >> i)))
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.fin.uniforms.asp.value = w / h
  }
  blit(m, to) { this.fs.material = m; this.r.setRenderTarget(to); this.r.render(this.fsS, this.fsC) }
  render(scene, t, hud) {
    const r = this.r; r.setRenderTarget(this.main); r.render(scene, this.cam); if (hud) { r.autoClear = false; r.clearDepth(); const s = r.shadowMap.needsUpdate; r.shadowMap.enabled = false; r.render(hud.scene, hud.cam); r.shadowMap.enabled = true; r.shadowMap.needsUpdate = s; r.autoClear = true }
    let src = this.main
    for (const l of this.lv) { const u = this.down.uniforms; u.t.value = src.texture; u.p.value.set(.5 / l.width, .5 / l.height); this.blit(this.down, l); src = l }
    for (let i = 3; i >= 0; i--) { const u = this.up.uniforms; u.t.value = src.texture; u.b.value = this.lv[i].texture; u.p.value.set(.5 / src.width, .5 / src.height); u.k.value = i === 0 ? .85 : .7; this.blit(this.up, this.ul[i]); src = this.ul[i] }
    const f = this.fin.uniforms; f.t.value = this.main.texture; f.b1.value = this.ul[0].texture; f.b2.value = this.ul[2].texture; f.time.value = t; this.blit(this.fin, null)
  }
}
