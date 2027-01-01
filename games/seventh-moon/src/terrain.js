// Pure height logic. No graphics imports, so a future co-op server can share it.
import{clamp,lerp,ss,noise,fbm}from'./util.js';
export const SIZE=900,N=560,CELL=SIZE/N;
export const ARENA={x:0,z:-262,r:33};
// main road, village to lagoon
export const PATH=[[0,300],[4,252],[14,205],[-8,160],[-26,112],[-6,62],[22,18],[14,-34],[-14,-84],[-6,-136],[0,-190],[0,-262]];
const SPURS=[[[-26,112],[-66,74],[-104,40]],[[22,18],[66,28],[98,58]],[[-14,-84],[42,-104],[96,-112]],[[-6,62],[-40,20],[-96,-46]],[[98,58],[136,34],[168,-20]],[[-8,160],[-66,178],[-150,190]],[[-14,-84],[-17,-119]],[[-6,-136],[36,-139]]];
const segs=[];for(const p of[PATH,...SPURS])for(let i=0;i<p.length-1;i++)segs.push([...p[i],...p[i+1],p===PATH?1:i<3&&(p[0][0]==98||p[1][0]==-66)?.5:.7]);
export function pathDist(x,z){let d=1e9;for(const[a,b,c,e,w]of segs){const dx=c-a,dz=e-b,t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz));const q=Math.hypot(x-a-dx*t,z-b-dz*t)/w;if(q<d)d=q}return d}
export const PADS=[[0,268,30,.0],[-108,42,22],[100,60,20],[98,-114,20],[-98,-48,14],[168,-20,11],[-150,190,9]];
function smoothH(x,z){
 const cx=26*Math.sin(z*.013),t=ss(-215,300,z);const floor=lerp(1.2,46,Math.pow(t,1.12));
 const w=62+22*noise(z*.011,3.3)+26*ss(40,-190,z);const d=Math.max(0,Math.abs(x-cx)-w);
 let h=floor+fbm(x*.012,z*.012,3)*7*ss(0,60,d+22);
 h+=Math.pow(d/52,1.3)*17*(1+.35*noise(x*.01+9,z*.01));
 const far=ss(130,300,Math.abs(x-cx));h+=far*(60*Math.abs(fbm(x*.009+4,z*.009,4))+46*Math.max(0,noise(x*.021,z*.021)));
 h+=ss(300,430,z)*(40+50*Math.abs(fbm(x*.01,z*.01,4)));
 return h}
export function rawHeight(x,z){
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
  const sand=1-ss(1.6,3.4,h+noise(x*.1,z*.1));
  MASK[k]=path*255;MASK[k+1]=paddy*255;MASK[k+2]=clamp((1-path*1.1)*(1-ss(.5,.9,s))*(1-sand)*(.55+.6*noise(x*.04,z*.04)+.25))*255;MASK[k+3]=sand*255}}
export function height(x,z){let u=(x+SIZE/2)/CELL,v=(z+SIZE/2)/CELL;u=clamp(u,0,N-.001);v=clamp(v,0,N-.001);const i=u|0,j=v|0,a=u-i,b=v-j,k=j*(N+1)+i;const h00=H[k],h10=H[k+1],h01=H[k+N+1],h11=H[k+N+2];return a+b<1?h00+(h10-h00)*a+(h01-h00)*b:h11+(h01-h11)*(1-a)+(h10-h11)*(1-b)}
export function slope(x,z){const e=1.3;const dx=(height(x+e,z)-height(x-e,z))/(2*e),dz=(height(x,z+e)-height(x,z-e))/(2*e);return Math.hypot(dx,dz)}
export function maskAt(x,z,c){const i=clamp(Math.round((x+SIZE/2)/CELL),0,N),j=clamp(Math.round((z+SIZE/2)/CELL),0,N);return MASK[(j*(N+1)+i)*4+c]/255}
