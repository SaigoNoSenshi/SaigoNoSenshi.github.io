export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const angd=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(77);const a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
const G=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y);x-=X;y-=Y;const xi=X&255,yi=Y&255,u=x*x*x*(x*(x*6-15)+10),v=y*y*y*(y*(y*6-15)+10);const g=(h,a,b)=>{const q=G[h&7];return q[0]*a+q[1]*b};const A=P[xi]+yi,B=P[xi+1]+yi;return 1.5*lerp(lerp(g(P[A],x,y),g(P[B],x-1,y),u),lerp(g(P[A+1],x,y-1),g(P[B+1],x-1,y-1),u),v)}
export function fbm(x,y,o=4){let a=.5,s=0;for(let i=0;i<o;i++){s+=a*noise(x,y);x=x*2.03+17.1;y=y*2.03+9.7;a*=.5}return s}
export const pick=(a,r=Math.random)=>a[r()*a.length|0];
