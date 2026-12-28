'use strict';
/* Drawing helpers, the hero rig, pets and Moss the snail. Every shape is drawn in code. */
/* rounded rectangles for browsers from before 2022 */
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){let q=Array.isArray(r)?r:[r];if(q.length===1)q=[q[0],q[0],q[0],q[0]];if(q.length===2)q=[q[0],q[1],q[0],q[1]];const m=Math.min(Math.abs(w),Math.abs(h))/2,[a,b,c,d]=[0,1,2,3].map(i=>Math.max(0,Math.min(m,q[i]||0)));this.moveTo(x+a,y);this.arcTo(x+w,y,x+w,y+h,b);this.arcTo(x+w,y+h,x,y+h,c);this.arcTo(x,y+h,x,y,d);this.arcTo(x,y,x+w,y,a);this.closePath()};
const TAU=Math.PI*2,INK='#16324a';
const disc=(x,a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,Math.max(0,r),0,TAU);x.fill()};
const oval=(x,a,b,rx,ry,r,c)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,Math.max(0,rx),Math.max(0,ry),r,0,TAU);x.fill()};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
const poly=(x,c,...q)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<q.length;i+=2)x.lineTo(q[i],q[i+1]);x.closePath();x.fill()};
const shade=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(k>1?parseInt(h.slice(i,i+2),16)+(255-parseInt(h.slice(i,i+2),16))*(k-1):parseInt(h.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
function flower(x,cx,cy,r,c,eye,n,a){for(let i=0;i<n;i++){const q=a+i/n*TAU;oval(x,cx+Math.cos(q)*r*.62,cy+Math.sin(q)*r*.62,r*.48,r*.3,q,c)}disc(x,cx,cy,r*.34,eye)}
function star(x,cx,cy,r,c,a=0){x.fillStyle=c;x.beginPath();for(let i=0;i<10;i++){const q=a-Math.PI/2+i*Math.PI/5,m=i&1?r*.48:r;x.lineTo(cx+Math.cos(q)*m,cy+Math.sin(q)*m)}x.closePath();x.lineJoin='round';x.fill()}
function heart(x,cx,cy,r,c){x.fillStyle=c;x.beginPath();x.moveTo(cx,cy+r);x.bezierCurveTo(cx-r*1.7,cy-r*.2,cx-r*.7,cy-r*1.3,cx,cy-r*.4);x.bezierCurveTo(cx+r*.7,cy-r*1.3,cx+r*1.7,cy-r*.2,cx,cy+r);x.fill()}
function note(x,cx,cy,r,c){oval(x,cx-r*.3,cy+r*.6,r*.45,r*.33,-.3,c);x.fillStyle=c;x.fillRect(cx+r*.02,cy-r,r*.17,r*1.6);poly(x,c,cx+r*.02,cy-r,cx+r*.8,cy-r*.55,cx+r*.02,cy-r*.35)}
const bone=(x,c,w,...q)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=4)x.quadraticCurveTo(q[i],q[i+1],q[i+2],q[i+3]);x.stroke()};

/* H: {a,f,c,b,h,p}  o: {ph stride, t clock, air, vy, slide, spin 0..1, sq squash, mood: run|idle|cheer|ouch} ; origin is between the feet */
function critter(x,H,o){
 const A=ANIMALS[H.a][0],bird=A==='Penguin'||A==='Owl',f=A==='Panda'?'#fffaf0':FUR[H.f],fs=shade(f,.82),fl=shade(f,1.28),dk=A==='Panda'?'#34384a':fs,c=COAT[H.c],cs=shade(c,.82),b=BOOT[H.b],bs=shade(b,.78);
 const t=o.t||0,ph=o.ph||0,air=o.air,vy=clamp((o.vy||0)/800,-1,1),mood=o.mood||'run',idle=mood==='idle',cheer=mood==='cheer',run=!air&&!o.slide&&!idle&&!cheer;
 const breath=idle?Math.sin(t*2.6)*.018:0,sq=(o.sq||0)+(air?-vy*.1*Math.sign(-vy||1)*0:0)+breath,flop=run?Math.sin(ph*2)*.16:air?vy*.6:Math.sin(t*2)*.05;
 x.save();x.lineCap='round';x.lineJoin='round';
 if(cheer)x.translate(0,-Math.abs(Math.sin(t*6))*15);
 if(o.spin){x.translate(0,-32);x.rotate(o.spin*TAU);x.translate(0,32)}
 const st=air?1+Math.abs(vy)*.07:1;x.scale((1+sq)/st,(1-sq)*st);
 if(o.slide){x.translate(-8,1);x.rotate(-1.05);x.scale(.86,.86);x.translate(4,6)}else x.rotate(air?vy*.12-.04:run?.08:0);
 const bob=run?-Math.abs(Math.sin(ph))*4:0;x.translate(0,bob);
 /* tail, always a beat behind the body */
 x.save();x.translate(-12,-19);x.rotate(Math.sin(ph-1)*(run?.28:0)+flop*.8+(idle||cheer?Math.sin(t*5)*.22:0));
 if(A==='Fox'){x.fillStyle=f;x.beginPath();x.moveTo(3,4);x.bezierCurveTo(-14,10,-34,0,-31,-19);x.bezierCurveTo(-24,-20,-10,-16,3,-5);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-31,-19);x.bezierCurveTo(-33,-8,-28,-2,-23,1);x.bezierCurveTo(-24,-6,-22,-12,-19,-17);x.bezierCurveTo(-24,-20,-28,-20,-31,-19);x.fill()}
 else if(A==='Bunny'){disc(x,-4,0,7,'#fff');disc(x,-6,-2,3,'#ffffff')}else if(A==='Bear'||A==='Panda')disc(x,-3,0,5,dk);
 else if(A==='Cat'){bone(x,f,6,0,2,-16,6,-19,-8,-22,-20,-14,-23);bone(x,fs,6,-17,-19,-17,-22,-14,-23)}
 else if(A==='Dragon'){poly(x,f,4,-7,-12,-1,-28,4,-14,7,3,7);poly(x,'#ffcf3f',-24,-2,-35,3,-25,10);poly(x,'#ffcf3f',-6,-3,-10,-10,-13,-2)}
 else if(A==='Axolotl'){x.fillStyle=f;x.beginPath();x.moveTo(3,-6);x.quadraticCurveTo(-20,-14,-30,2);x.quadraticCurveTo(-16,10,3,6);x.fill();bone(x,fl,3,-4,0,-14,-2,-24,2)}
 else if(A==='Penguin')poly(x,f,2,-4,-10,4,2,6);else if(A==='Owl'){poly(x,fs,2,-6,-15,2,-11,7,3,6)}x.restore();
 if(A==='Hedgehog'){for(let k=0;k<9;k++){const q=2.15+k*.27+flop*.1;poly(x,k&1?'#6b4a33':'#8a6243',-4+Math.cos(q-.2)*15,-30+Math.sin(q-.2)*17,-4+Math.cos(q)*27,-30+Math.sin(q)*29,-4+Math.cos(q+.2)*15,-30+Math.sin(q+.2)*17)}}
 if(A==='Dragon'){const u=air?Math.sin(t*22)*.5:Math.sin(t*3)*.12;x.save();x.translate(-9,-30);x.rotate(u);poly(x,fs,2,0,-22,-17,-19,-6,-25,-2,-15,3,-16,9,0,8);bone(x,f,2,0,1,-10,-7,-20,-15);x.restore()}
 /* arms: far one first */
 const arm=(front)=>{const k=front?0:Math.PI,col=front?cs:shade(c,.68),sx=front?1:4,sy=-31;let a;if(cheer)a=(front?2.7:-2.7)+Math.sin(t*12)*.25;else if(air)a=vy<0?(front?-2.3:2.2):(front?-1.7:1.8)+Math.sin(t*20)*.2;else if(o.slide)a=front?2.4:2;else if(idle)a=(front?-.25:.35)+Math.sin(t*2.6)*.06;else a=Math.sin(ph+k)*1.05+.25;
  const ex=sx+Math.sin(a)*8,ey=sy+Math.cos(a)*8,a2=a+(run?.75:.25),hx=ex+Math.sin(a2)*7,hy=ey+Math.cos(a2)*7;
  if(bird){oval(x,sx+Math.sin(a)*9,sy+Math.cos(a)*9,4.6,11,-a,front?f:fs)}else{bone(x,col,7,sx,sy,ex,ey,hx,hy);disc(x,hx+Math.sin(a2)*2.5,hy+Math.cos(a2)*2.5,4,front?(A==='Panda'?dk:f):dk)}};
 arm(false);
 /* legs with knees, and wellies that point where they should */
 const leg=(lx,q,front)=>{let fx,fy,r=0;if(air){fx=lx+(front?7:-9)+vy*2;fy=-5+(front?-5:2);r=front?-.25:.45}else if(o.slide){fx=lx+(front?8:2);fy=-2;r=-.3}else if(run){fx=lx+Math.sin(q)*14;fy=-Math.max(0,Math.cos(q))*11-1;r=Math.max(0,Math.cos(q))*.5-(Math.sin(q)>.6?.25:0)}else{fx=lx;fy=-1}
  fy-=bob;const kx=(lx+fx)/2+4,ky=(-14+fy)/2-3;bone(x,front?(A==='Panda'?dk:fs):shade(fs,.86),7,lx,-14,kx,ky,fx,fy-6);x.save();x.translate(fx,fy);x.rotate(r);x.fillStyle=front?b:bs;rr(x,-5,-12,10,12,3);x.fill();rr(x,-5,-6,16,7,4);x.fill();x.fillStyle=front?shade(b,1.35):b;x.fillRect(-5,-12,10,2.6);x.restore()};
 leg(5,ph+Math.PI,false);leg(-4,ph,true);
 /* raincoat, with its pattern clipped inside */
 const hem=run?Math.sin(ph*2)*1.6:air?-vy*3:0,coat=()=>{x.beginPath();x.moveTo(-8,-36);x.quadraticCurveTo(0,-39,8,-36);x.quadraticCurveTo(13,-24,15+hem*.4,-12);x.quadraticCurveTo(0,-8+hem*.4,-16-hem,-11+hem*.6);x.quadraticCurveTo(-13,-26,-8,-36);x.closePath()};
 x.fillStyle=c;coat();x.fill();x.save();coat();x.clip();const P=COATP[H.p||0][0],pc=H.c===7?'#e5484d':'#ffffff';
 if(P==='Spots')for(const[a,d]of[[-9,-16],[-2,-23],[5,-15],[9,-27],[-6,-31],[12,-18]])disc(x,a,d,2.5,pc);
 if(P==='Stripes')for(let k=0;k<3;k++){x.fillStyle=pc;x.fillRect(-20,-32+k*8,40,3.4)}
 if(P==='Stars')for(const[a,d]of[[-8,-17],[0,-25],[7,-15],[-5,-32],[10,-26]])star(x,a,d,3.8,pc,a);
 if(P==='Hearts')for(const[a,d]of[[-8,-17],[0,-25],[7,-16],[-5,-32],[10,-27]])heart(x,a,d,2.8,pc);
 x.fillStyle=cs;x.globalAlpha=.55;x.beginPath();x.moveTo(-22,-40);x.lineTo(-7,-40);x.quadraticCurveTo(-9,-22,-7,-4);x.lineTo(-22,-4);x.fill();x.globalAlpha=1;x.restore();
 bone(x,cs,1.6,5,-35,8,-24,8,-11);for(const y of[-30,-23,-16])disc(x,5+(-30-y)*-.12,y,1.6,INK);
 /* head */
 const hx=4+(run?Math.sin(ph*2)*.6:0),hy=-50+(run?Math.sin(ph*2-.6)*1.1:0),R=17.5;
 x.save();x.translate(hx,hy);x.rotate(idle?Math.sin(t*1.3)*.05:cheer?Math.sin(t*6)*.1:-(air?vy*.12:.06));
 const ear=(ex,ey,r,fn)=>{x.save();x.translate(ex,ey);x.rotate(r+flop*.7);fn();x.restore()};
 if(A==='Fox'||A==='Cat'){const h=A==='Fox'?18:14;ear(-7,-11,-.35,()=>poly(x,fs,-8,3,-2,-h,7,1));ear(8,-12,.18,()=>{poly(x,f,-7,3,2,-h,8,4);poly(x,A==='Fox'?'#fff':'#ffb6c0',-3,2,2,-h+6,5,3)})}
 if(A==='Bunny'){ear(-5,-13,-.35,()=>oval(x,0,-15,5.4,17,0,fs));ear(5,-14,-.02,()=>{oval(x,0,-15,5.8,17,0,f);oval(x,.5,-14,2.8,12,0,'#ffb6c0')})}
 if(A==='Bear'||A==='Panda'){disc(x,-11,-13,7,dk);disc(x,11,-13,7,A==='Panda'?dk:f);if(A==='Bear')disc(x,11,-13,3.6,'#ffd9b8')}
 if(A==='Hedgehog'){for(let k=0;k<8;k++){const q=2.7+k*.3;poly(x,k&1?'#6b4a33':'#8a6243',Math.cos(q-.2)*14,Math.sin(q-.2)*14,Math.cos(q)*27,Math.sin(q)*26,Math.cos(q+.2)*14,Math.sin(q+.2)*14)}disc(x,9,-13,5,fs)}
 if(A==='Dragon'){ear(-6,-13,-.35,()=>poly(x,'#e8b52c',-4,2,-3,-14,5,1));ear(6,-14,.12,()=>poly(x,'#ffcf3f',-4,2,2,-15,5,2))}
 if(A==='Axolotl')for(const s of[-1,1])for(const k of[-.55,0,.55]){x.save();x.translate(s*14,-2);x.rotate(k+flop*.6+(s<0?Math.PI:0));bone(x,'#e5486b',4.5,0,0,8,-3,15,-1);disc(x,15,-1,3.4,'#ff7f98');x.restore()}
 if(A==='Owl'){ear(-9,-13,-.5,()=>poly(x,fs,-5,4,-1,-11,6,2));ear(10,-13,.5,()=>poly(x,f,-6,3,1,-11,5,4))}
 oval(x,0,0,R*1.04,R,0,f);x.save();x.beginPath();x.ellipse(0,0,R*1.04,R,0,0,TAU);x.clip();oval(x,-14,8,13,18,.3,fs);oval(x,5,-13,9,4.5,-.15,fl);
 if(A==='Fox')oval(x,9,12,17,11,-.1,'#fff');if(A==='Penguin'){oval(x,9,3,13,14,0,'#fff')}if(A==='Owl'){disc(x,-1,0,9.5,'#fff6e2');disc(x,13,0,9,'#fff6e2')}if(A==='Hedgehog')oval(x,8,5,15,12,0,'#ffe6cb');if(A==='Panda'){oval(x,9,-2,6,7.5,.35,dk);oval(x,-5,-1,5.5,7.5,-.35,dk)}x.restore();
 if(A==='Frog'){disc(x,-7,-15,8,fs);disc(x,8,-16,8.6,f)}
 /* face */
 const eyL=A==='Frog'?-16:A==='Owl'?0:-1.5,e1=A==='Frog'?9:A==='Owl'?12:10.5,e0=A==='Frog'?-6:A==='Owl'?0:-3.5,blink=mood==='ouch'||(t*.9+H.a)%3.4<.13,joy=cheer||o.spin;
 for(const[ex,k]of[[e0,.9],[e1,1]]){if(blink||joy){x.strokeStyle=A==='Panda'?'#fff':INK;x.lineWidth=2.4;x.beginPath();joy?x.arc(ex,eyL+2,3.8,Math.PI*1.1,Math.PI*1.9):(x.moveTo(ex-3.5,eyL),x.lineTo(ex+3.5,eyL+.6));x.stroke()}
  else{if(A==='Panda')oval(x,ex,eyL,4.4,5.6,0,'#fff');oval(x,ex+.6,eyL,3.7*k,5.2*k,0,INK);disc(x,ex+1.9,eyL-2.1,1.7,'#fff');disc(x,ex-.5,eyL+2.2,.9,'#ffffffcc')}}
 oval(x,-8.5,7,4,2.6,0,'#ff6f7f66');oval(x,14.5,7,3,2.4,0,'#ff6f7f66');
 const open=air||cheer||mood==='ouch',mouth=(mx,my,s=1)=>{if(open){x.fillStyle='#8c2438';x.beginPath();x.arc(mx,my-1,4.2*s,0,Math.PI);x.fill();oval(x,mx,my+1.5*s,2.2*s,1.2*s,0,'#ff8a9a')}else{x.strokeStyle=INK;x.lineWidth=1.8;x.beginPath();x.arc(mx,my-2.4,3.4*s,.25,Math.PI-.25);x.stroke()}};
 if(A==='Fox'){oval(x,16,5.5,6.5,4.6,.05,'#fff');disc(x,21.5,3.6,2.8,INK);mouth(13,10.5,.85)}
 else if(A==='Bear'||A==='Panda'){oval(x,8,7.5,7.6,5.8,0,A==='Bear'?'#ffe2c4':'#fff');oval(x,9,4.4,3.2,2.3,0,INK);mouth(8.4,10,.8)}
 else if(A==='Bunny'||A==='Cat'){oval(x,5,4.4,2.4,1.7,0,'#e5486b');mouth(5.4,9,.9);if(A==='Bunny'&&!open){x.fillStyle='#fff';x.fillRect(4,9.6,3,3.2)}if(A==='Cat'){x.strokeStyle='#ffffffcc';x.lineWidth=1.2;x.beginPath();for(const q of[0,3.5]){x.moveTo(13,5+q);x.lineTo(23,3+q*1.7);x.moveTo(-6,5+q);x.lineTo(-17,3+q*1.7)}x.stroke()}}
 else if(bird){poly(x,'#ff9f2e',1.5,3,11,3,6.4,open?12:9.5);if(open)poly(x,'#d9761a',3,8,10,8,6.5,14)}
 else if(A==='Hedgehog'){oval(x,17,4.5,6,3.8,-.1,'#ffe6cb');disc(x,22,3,2.8,INK);mouth(11,9.5,.8)}
 else if(A==='Frog')mouth(3,5,1.7);else if(A==='Axolotl')mouth(4,6,1.3);else{oval(x,11,6,7.5,5.4,0,shade(f,1.15));disc(x,14.5,3.6,1.1,INK);disc(x,10.5,3.4,1.1,INK);mouth(9,9.4,.9)}
 /* hats sit on the head and tip with it */
 const T=HATS[H.h][0],top=A==='Frog'?-20:-14;x.translate(0,top);x.rotate(-.06+flop*.15);
 if(T==='Rain hat'){x.fillStyle=c;x.beginPath();x.arc(0,2,14.5,Math.PI,0);x.fill();x.fillStyle=cs;x.beginPath();x.arc(0,2,14.5,Math.PI,Math.PI*1.33);x.lineTo(-4,2);x.fill();oval(x,-1,3,23,5,-.05,cs);oval(x,0,1.8,22,3.6,-.05,c)}
 else if(T==='Daisy')flower(x,-6,0,10,'#fff','#ffcf3f',8,t*.5);
 else if(T==='Party hat'){poly(x,'#2f8fd0',-10,3,0,-25,11,2);poly(x,'#ffcf3f',-7.5,-3.5,-4.6,-11.8,6.7,-8,8.8,-3);disc(x,0,-25,4.4,'#e5484d')}
 else if(T==='Crown'){poly(x,'#ffcf3f',-13,3,-15,-12,-8,-5,0,-16,8,-5,15,-12,13,3);x.fillStyle='#e8a91f';x.fillRect(-13,-1,26,4);disc(x,0,-3.5,2.6,'#e5484d');disc(x,-8,-2.5,1.8,'#2f8fd0');disc(x,8,-2.5,1.8,'#2f8fd0')}
 else if(T==='Bobble hat'){x.fillStyle='#e5484d';x.beginPath();x.arc(0,1,15,Math.PI,0);x.fill();x.fillStyle='#fff';rr(x,-17,-3,34,7,3.5);x.fill();disc(x,0,-16,5.5,'#fff')}
 else if(T==='Explorer hat'){oval(x,0,2,24,5,0,'#b98a4e');x.fillStyle='#d6a868';x.beginPath();x.arc(0,1,14,Math.PI,0);x.fill();x.fillStyle='#7a4a2c';x.fillRect(-14,-3,28,4)}
 else if(T==='Wizard hat'){oval(x,0,2,22,4.6,0,'#3f3a8c');x.fillStyle='#5650b0';x.beginPath();x.moveTo(-13,1);x.quadraticCurveTo(-4,-18,-12,-31);x.quadraticCurveTo(6,-20,13,1);x.fill();star(x,0,-7,4.5,'#ffcf3f',t*.6);star(x,-5,-19,2.6,'#ffcf3f')}
 else if(T==='Star band'){bone(x,'#ffcf3f',3,-13,4,0,-4,13,3);for(const s of[-1,1]){const w=Math.sin(t*9+s)*(run?3:1);bone(x,'#ffcf3f',2,s*6,-1,s*8,-9,s*10+w,-14);star(x,s*10+w,-17,6,s<0?'#ff8fb0':'#7fe0d0',t)}}
 else if(T==='Space helmet'){x.translate(0,-top);x.strokeStyle='#ffffff';x.lineWidth=3;x.fillStyle='#d6f1ff55';x.beginPath();x.arc(1,-3,26,0,TAU);x.fill();x.stroke();x.strokeStyle='#ffffffcc';x.lineWidth=3.5;x.beginPath();x.arc(1,-3,20,-2.6,-1.9);x.stroke();x.fillStyle='#e8eef4';rr(x,-14,19,30,7,3.5);x.fill()}
 x.restore();arm(true);x.restore();
}
function pet(x,k,t){const n=PETS[k][0],w=Math.sin(t*26)*.5;x.save();x.lineCap='round';
 if(n==='Ladybird'){oval(x,-2,-9,5,9,-.6+w,'#ffffffbb');oval(x,4,-9,5,9,.3-w,'#ffffffbb');disc(x,8,-1,5,INK);oval(x,-1,0,10,8.5,0,'#e5484d');for(const[a,b]of[[-5,-3],[1,-3],[-4,4],[2,4]])disc(x,a,b,1.7,INK);disc(x,10,-2,1.4,'#fff')}
 else if(n==='Snail'){moss(x,t,.32)}
 else if(n==='Duckling'){const b=Math.abs(Math.sin(t*9))*2;x.translate(0,-b);oval(x,-2,2,10,7.5,0,'#ffcf3f');poly(x,'#ffcf3f',-9,-1,-16,-5,-10,5);disc(x,6,-7,6.5,'#ffd95e');poly(x,'#ff9f2e',11,-8,18,-5.5,11,-4);disc(x,7.5,-8.5,1.5,INK);oval(x,-3,1,5,4,w*.6,'#f0b727')}
 else if(n==='Firefly'){disc(x,-3,2,15+Math.sin(t*4)*3,'#fff2a055');oval(x,-3,2,6,5,.3,'#ffe36b');oval(x,3,-2,6,4.6,.3,INK);oval(x,0,-9,3.6,8,-.4+w,'#ffffffbb');disc(x,7,-4,1.5,'#fff')}
 else if(n==='Little cloud'){oval(x,0,3,15,7,0,'#fff');disc(x,-5,-2,8,'#fff');disc(x,5,-3,7,'#fff');disc(x,-1,1,1.4,INK);disc(x,6,1,1.4,INK);x.strokeStyle=INK;x.lineWidth=1.3;x.beginPath();x.arc(2.5,2.5,2,.2,Math.PI-.2);x.stroke();for(let i=0;i<3;i++){const u=(t*1.6+i/3)%1;oval(x,-7+i*7,10+u*12,1.3,2.4,0,'#58bfe0')}}
 x.restore()}
function moss(x,t,s=1,talk=0){x.save();x.scale(s,s);x.lineCap='round';const b=Math.sin(t*2.2)*2,g='#c9d982',gs='#a9bd5f';
 x.fillStyle=g;x.beginPath();x.moveTo(-52,2);x.quadraticCurveTo(-20,-12,20,-8);x.quadraticCurveTo(26,-40+b,34,-46+b);x.quadraticCurveTo(62,-50+b,60,-24+b);x.quadraticCurveTo(58,2,34,3);x.lineTo(-52,3);x.fill();x.fillStyle=gs;x.fillRect(-48,-1,84,4);
 disc(x,-10,-30,31,'#d9703f');disc(x,-10,-30,24,'#e8925a');disc(x,-8,-28,16,'#d9703f');disc(x,-6,-27,9,'#e8925a');disc(x,-5,-26,4,'#b5552c');for(const[a,c]of[[-34,-46],[-20,-58]])oval(x,a,c,9,5,-.6,'#69b547');
 for(const[e,k]of[[40,0],[54,1]]){bone(x,g,5,e,-44+b,e,-58+b,e+k*4,-66+b);disc(x,e+k*4,-68+b,7,'#fff');(t*.8)%4<.14?bone(x,INK,2,e+k*4-4,-68+b,e+k*4,-68+b,e+k*4+4,-68+b):disc(x,e+k*4+1.5,-68+b,3.6,INK)}
 if(talk&&Math.sin(t*22)>0){x.fillStyle='#8c2438';x.beginPath();x.ellipse(48,-23+b,5,4.5,0,0,TAU);x.fill()}else{x.strokeStyle=INK;x.lineWidth=2.4;x.beginPath();x.arc(47,-28+b,7,.3,Math.PI-.4);x.stroke()}oval(x,36,-24+b,4,2.6,0,'#ff6f7f77');
 poly(x,'#e8c56b',30,-46+b,64,-50+b,60,-55+b,34,-51+b);x.restore()}
