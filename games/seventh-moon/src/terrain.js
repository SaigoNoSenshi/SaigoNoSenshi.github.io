// Pure height logic. No graphics imports, so a future co-op server can share it.
import{clamp,lerp,ss,noise,fbm}from'./util.js';import{Z2}from'./zone2.data.js';import{Z3}from'./zone3.data.js';export let ZONE=1;
export const SIZE=900,N=560,CELL=SIZE/N;
export let ARENA={x:0,z:-262,r:33};
// main road, village to lagoon
export let PATH=[[0,300],[4,252],[14,205],[-8,160],[-26,112],[-6,62],[22,18],[14,-34],[-14,-84],[-6,-136],[0,-190],[0,-262]];
export let SPURS=[[[-26,112],[-66,74],[-104,40]],[[22,18],[66,28],[98,58]],[[-14,-84],[42,-104],[96,-112]],[[-6,62],[-40,20],[-96,-46]],[[98,58],[136,34],[168,-20]],[[-8,160],[-66,178],[-150,190]],[[-14,-84],[-17,-119]],[[-6,-136],[36,-139]]];
let segs=[];const mk=()=>{segs=[];for(const p of[PATH,...SPURS])for(let i=0;i<p.length-1;i++)segs.push([...p[i],...p[i+1],p===PATH?1:ZONE>=2?.72:i<3&&(p[0][0]==98||p[1][0]==-66)?.5:.7])};mk();
export function pathDist(x,z){let d=1e9;for(const[a,b,c,e,w]of segs){const dx=c-a,dz=e-b,t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz));const q=Math.hypot(x-a-dx*t,z-b-dz*t)/w;if(q<d)d=q}return d}
export let PADS=[[0,268,30,.0],[-108,42,22],[100,60,20],[98,-114,20],[-98,-48,14],[168,-20,11],[-150,190,9]];
function smoothH(x,z){
 const cx=26*Math.sin(z*.013),t=ss(-215,300,z);const floor=lerp(1.2,46,Math.pow(t,1.12));
 const w=62+22*noise(z*.011,3.3)+26*ss(40,-190,z);const d=Math.max(0,Math.abs(x-cx)-w);
 let h=floor+fbm(x*.012,z*.012,3)*7*ss(0,60,d+22);
 h+=Math.pow(d/52,1.3)*17*(1+.35*noise(x*.01+9,z*.01));
 const far=ss(130,300,Math.abs(x-cx));h+=far*(60*Math.abs(fbm(x*.009+4,z*.009,4))+46*Math.max(0,noise(x*.021,z*.021)));
 h+=ss(300,430,z)*(40+50*Math.abs(fbm(x*.01,z*.01,4)));
 return h}
const Z1={PATH,SPURS,PADS,ARENA};export function setZone(z){ZONE=z;const S=z==2?Z2:z==3?Z3:Z1;PATH=S.PATH;SPURS=S.SPURS;PADS=S.PADS;ARENA=S.ARENA;mk()}
// ---- Bakawan: a forest standing in the tide, walled by limestone towers
const hs=(a,b,c)=>{let h=Math.imul(a,374761393)+Math.imul(b,668265263)+Math.imul(c,2147483647-c*977);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const TW=[];const towers=()=>{if(TW.length)return TW;const C=46;for(let b=-11;b<=11;b++)for(let a=-11;a<=11;a++){if(hs(a,b,1)<.2)continue;const X=(a+.5+(hs(a,b,2)-.5)*.95)*C,Z=(b+.5+(hs(a,b,3)-.5)*.95)*C;const wob=26*Math.sin(Z*.017+1);const far=Math.max(ss(150,205,Math.abs(X)+wob*.6),ss(316,360,Z),ss(-300,-345,Z)*ss(52,110,Math.abs(X)));if(far<.12)continue;const big=Math.pow(hs(a,b,4),1.8);TW.push([X,Z,lerp(9,31,big)*(.6+.4*far),(20+28*hs(a,b,5)+74*big)*(.45+.55*far),hs(a,b,6)*6.28,.62+.38*hs(a,b,7),a*7+b])}
 // the gate: two leaning giants either side of the moon
 TW.push([-62,-322,24,96,.4,.7,3],[66,-330,27,112,1.9,.72,5],[-38,-352,15,58,1,.8,9]);return TW};
const tower=(x,z)=>{let h=0;for(const[X,Z,R,top,ro,el,sd]of towers()){const dx=x-X,dz=z-Z;if(Math.abs(dx)>R*1.7||Math.abs(dz)>R*1.7)continue;const c=Math.cos(ro),s=Math.sin(ro),u=dx*c+dz*s,v=(dz*c-dx*s)/el;const d=Math.hypot(u,v)+noise(x*.07+sd,z*.07)*R*.22+noise(x*.27,z*.27+sd)*1.3;const q=1-ss(R*.66,R*.98,d);if(q>0){const led=.5+.5*Math.sin(q*9+noise(x*.05,z*.05)*3);h=Math.max(h,top*(q*.92+.05*led*q*(1-q)*4)*(.86+.2*noise(x*.06+sd,z*.06)+.1*(1-Math.min(1,d/R))))}}return h};
function raw2(x,z){
 const ch=Math.abs(noise(x*.0085+3,z*.0085+40)),hum=noise(x*.035+11,z*.035)+.45*noise(x*.09,z*.09+7);
 let h=-.30+.7*hum+1.9*ss(.34,.95,hum);h-=2.9*(1-ss(.035,.13,ch));h-=1.6*ss(150,205,Math.abs(x))*(1-ss(.2,.6,hum));
 h-=5*ss(-205,-250,z);h-=2.5*ss(300,330,z);
 for(const[px,pz,r]of PADS){const d=Math.hypot(x-px,z-pz)+noise(x*.1,z*.1)*2.2;const c=r>25?.95:r<11?1.1:1.25;const k=1-ss(r*.86,r+7,d);if(k>0)h=lerp(h,c+(r>25?0:.16*noise(x*.2,z*.2))+(r<25?1.1*ss(r*.5,r*.95,d)*Math.max(0,noise(x*.06+5,z*.06)):0),k)}
 const pd=pathDist(x,z)+noise(x*.12,z*.12)*.35;h=lerp(Math.max(h,lerp(h,.8,1-ss(3.4,6.5,pd))),.82,1-ss(2.5,3.5,pd));
 const ad=Math.hypot(x-ARENA.x,z-ARENA.z)+noise(x*.07,z*.07)*2.4;const bowl=.32+.9*ss(20,33,ad)+.12*noise(x*.16,z*.16);h=lerp(bowl,h,ss(ARENA.r,ARENA.r+7,ad));
 // the rim of the lake, open only where the walk comes in
 const rim=(1-ss(2.5,9,Math.abs(ad-ARENA.r-7)))*ss(7,15,pathDist(x,z));h=Math.max(h,lerp(h,3.2+2.6*noise(x*.08,z*.08),rim));
 return Math.max(h,tower(x,z)*ss(9,24,pathDist(x,z))+h*.2)}
// ---- Abuhan: one long climb to the mouth of a volcano, with fire running down both sides
let LS3=null;export function lavaDist(x,z){if(!LS3){LS3=[];for(const[L,w]of Z3.LAVA)for(let i=0;i<L.length-1;i++)LS3.push([...L[i],...L[i+1],w])}let d=1e9;const X=x+7*noise(x*.03+5,z*.03),Z=z+7*noise(x*.03,z*.03+9);for(const[a,b,c,e,w]of LS3){const dx=c-a,dz=e-b,t=clamp(((X-a)*dx+(Z-b)*dz)/(dx*dx+dz*dz));const q=Math.hypot(X-a-dx*t,Z-b-dz*t)/w;if(q<d)d=q}return d}
const slope3=(x,z)=>2.2+54*Math.pow(ss(292,-226,z),1.12);
function raw3(x,z){
 const b0=slope3(x,z),ax=Math.abs(x+10*Math.sin(z*.018));
 let h=b0+3.4*fbm(x*.022,z*.022,3)+1.6*Math.abs(noise(x*.07,z*.07+4));
 const w=92+20*noise(z*.013,8.1),d=Math.max(0,ax-w);h+=Math.pow(d/40,1.35)*19*(1+.5*noise(x*.014+3,z*.014))+ss(8,70,d)*(20*Math.abs(fbm(x*.02+6,z*.02,4))+12*Math.pow(1-Math.abs(noise(x*.035,z*.03)),3));
 h-=7*ss(262,300,z)*(1-ss(4,14,Math.abs(x)))*0;h=lerp(h,-4,ss(288,326,z+6*noise(x*.05,1)));
 for(const[px,pz,r]of Z3.PADS){const c=slope3(px,pz)+.4,q=Math.hypot(x-px,z-pz)+noise(x*.09,z*.09)*2.4;h=lerp(c+.12*noise(x*.2,z*.2),h,ss(r*.86,r+13,q))}
 // rivers of fire lie in their own beds
 const ld=lavaDist(x,z);h=lerp(Math.min(h,b0+.5)-2.3,h+1.3*(1-ss(1,2.6,ld))*(.6+.8*Math.abs(noise(x*.16,z*.16))),ss(.82,1.18,ld));
 const pd=pathDist(x,z)+noise(x*.12,z*.12)*.35;h=lerp(b0+.35,h,ss(3.1,7.5,pd));
 // the crater: a floor of cooled stone in a ring of fire, walls all around, broken to the north where the moon looks in
 const X=x-Z3.ARENA.x,Z=z-Z3.ARENA.z,ad=Math.hypot(X,Z)+noise(x*.07,z*.07)*2.2,fl=slope3(0,-222)+.3,nr=ss(.15,.85,-Z/(Math.hypot(X,Z)+1));
 if(ad<120){const wall=fl-3+lerp(40,13,nr)*ss(44,74,ad)+6*Math.abs(noise(x*.06,z*.06))*ss(48,64,ad);const c=ad<31?fl+.18*noise(x*.16,z*.16):lerp(fl-.1,fl-3.2,ss(30,33.5,ad));let k=Math.max(c,ad>42?wall:-99);const gate=(1-ss(6.5+2*ss(-212,-180,z),13+3*ss(-212,-180,z),Math.abs(x)+1.4*noise(z*.12,3)))*ss(-226,-212,z)+(1-ss(3.6,6.6,Math.abs(x)))*ss(-262,-250,z)*(1-ss(-226,-212,z));k=lerp(k,Math.max(fl,Math.min(b0+.35,fl+1)),gate);h=lerp(k,h,ss(66,112,ad))}
 return h}
export function rawHeight(x,z){if(ZONE==2)return raw2(x,z);if(ZONE==3)return raw3(x,z);
 let h=smoothH(x,z);const pd=pathDist(x,z)+noise(x*.09,z*.09)*1.4;
 const cx=26*Math.sin(z*.013),side=ss(30,95,Math.abs(x-cx));const st=lerp(1.6,5.2,side),wn=noise(x*.022,z*.022)*.5;
 const q=h/st+wn,f=Math.floor(q),fr=q-f;const riser=ss(lerp(.62,.8,side),.99,fr);let th=(f+riser-wn)*st;
 const e=3,sl=Math.hypot(smoothH(x+e,z)-h,smoothH(x,z+e)-h)/e;const keep=(1-ss(.62,.95,sl))*(1-ss(185,250,Math.abs(x-cx)));th=lerp(h,th,keep);
 const pm=1-ss(3.2,9,pd);h=lerp(th,h-.15,pm);
 for(const[px,pz,r]of PADS){const d=Math.hypot(x-px,z-pz);if(d<r+16){const c=smoothH(px,pz);h=lerp(c,h,ss(r*.75,r+16,d))}}
 // coast: drop into the sea, except causeway and arena
 const coast=ss(-168,-206,z+noise(x*.03,1)*14)*(1-.0);let sea=lerp(h,-5.5-2*noise(x*.03,z*.03),coast);
 const cz=1-ss(4.5,9,Math.abs(x)+noise(x*.1,z*.1));const cw=cz*ss(-262,-250,z)*(1-ss(-150,-135,z)); if(cw>0)sea=lerp(sea,Math.max(sea,1.15+.2*noise(x*.2,z*.2)),cw);
 const ad=Math.hypot(x-ARENA.x,z-ARENA.z)+noise(x*.07,z*.07)*2;const am=1-ss(ARENA.r,ARENA.r+10,ad);sea=lerp(sea,1.25+.16*noise(x*.13,z*.13),am);
 return sea}
export const H=new Float32Array((N+1)*(N+1)),MASK=new Uint8Array((N+1)*(N+1)*4);
// Eroded mountains and baked light, made by art/erode.mjs. Without the file the plain hills still work.
export const LAND={flow:null,ao:null,sh:null};let delta=null;export function setLand(u){const S=(N+1)*(N+1);if(u.length!=S*5)return;delta=new Int16Array(S);for(let k=0;k<S;k++){const v=u[k]<<8|u[S+k];delta[k]=((v>>>1)^-(v&1))+(k%(N+1)?delta[k-1]:0)}['flow','ao','sh'].forEach((n,c)=>{const a=LAND[n]=new Uint8Array(S),o=S*(2+c);for(let k=0;k<S;k++)a[k]=(k%(N+1)?a[k-1]:0)+u[o+k]})}
export function build(){
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)H[j*(N+1)+i]=rawHeight(i*CELL-SIZE/2,j*CELL-SIZE/2);
 {const B=H.slice(),W=N+1;for(let j=1;j<N;j++)for(let i=1;i<N;i++){const k=j*W+i;H[k]=(B[k]*4+(B[k-1]+B[k+1]+B[k-W]+B[k+W])*2+B[k-W-1]+B[k-W+1]+B[k+W-1]+B[k+W+1])/16}}
 if(delta)for(let k=0;k<H.length;k++)H[k]+=delta[k]/10;
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const x=i*CELL-SIZE/2,z=j*CELL-SIZE/2,k=(j*(N+1)+i)*4,h=H[k/4];const s=slope(x,z);
  const pd=pathDist(x,z)+noise(x*.09,z*.09)*1.4;const path=1-ss(2,4.6,pd);const flat=1-ss(.07,.34,s);
  const cx=26*Math.sin(z*.013),dx=Math.abs(x-cx);let paddy=flat*ss(-.3,-.1,noise(x*.014+40,z*.014)+.35*ss(50,90,dx))*ss(8,13,pd)*ss(14,34,dx)*(1-ss(180,215,dx))*ss(3,6,h)*(1-ss(290,320,z));
  for(const[px,pz,r]of PADS)paddy*=ss(r-2,r+9,Math.hypot(x-px,z-pz));
  let sand=1-ss(1.6,3.4,h+noise(x*.1,z*.1));if(ZONE==2){paddy=0;sand=1-ss(.55,1.3,h+.35*noise(x*.1,z*.1));if(Math.hypot(x,z-226)<27)sand=1}if(ZONE==3){const ad=Math.hypot(x-ARENA.x,z-ARENA.z)+noise(x*.07,z*.07)*2.2,gate=Math.abs(x)<5.4&&z>-250;paddy=Math.max((1-ss(.80,.98,lavaDist(x,z)))*ss(3.4,4.6,pd)*(ad<56?0:1),gate?0:ss(31.6,33.6,ad)*(1-ss(45,49,ad)));sand=Math.max(1-ss(1.2,3.4,h+noise(x*.1,z*.1)),.25+.5*ss(-.1,.4,noise(x*.03,z*.03+7)))}
  MASK[k]=path*255;MASK[k+1]=paddy*255;MASK[k+2]=clamp((1-path*1.1)*(1-ss(.5,.9,s))*(1-sand)*(.55+.6*noise(x*.04,z*.04)+.25))*255;MASK[k+3]=sand*255}}
export function height(x,z){let u=(x+SIZE/2)/CELL,v=(z+SIZE/2)/CELL;u=clamp(u,0,N-.001);v=clamp(v,0,N-.001);const i=u|0,j=v|0,a=u-i,b=v-j,k=j*(N+1)+i;const h00=H[k],h10=H[k+1],h01=H[k+N+1],h11=H[k+N+2];return a+b<1?h00+(h10-h00)*a+(h01-h00)*b:h11+(h01-h11)*(1-a)+(h10-h11)*(1-b)}
export function slope(x,z){const e=1.3;const dx=(height(x+e,z)-height(x-e,z))/(2*e),dz=(height(x,z+e)-height(x,z-e))/(2*e);return Math.hypot(dx,dz)}
export function maskAt(x,z,c){const i=clamp(Math.round((x+SIZE/2)/CELL),0,N),j=clamp(Math.round((z+SIZE/2)/CELL),0,N);return MASK[(j*(N+1)+i)*4+c]/255}
