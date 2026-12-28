'use strict';
/* The canvas: reactive garden, obstacles, bosses and camera work. */
const cv=$('#c'),g=cv.getContext('2d');
let VW=960,VH=540,sc=1,dpr=1,maxDpr=2;
function size(){dpr=Math.min(maxDpr,devicePixelRatio||1);const w=innerWidth,h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;sc=Math.min(h/540,w/640);VW=w/sc;VH=h/sc;sc*=dpr}
addEventListener('resize',size);addEventListener('orientationchange',()=>setTimeout(size,250));size();
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},ease=u=>1-(1-u)**3;
let props=[]; /* what is on screen right now, so a tap can find it */
const back=u=>u<=0?0:u>=1?1:1+2.2*(u-1)**3+1.2*(u-1)**2;
function hills(D,base){
 const o=cam*.12,ridge=(off,h,a,b,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW+20;x+=20)g.lineTo(x,base-h-Math.sin((x+off)*a)*46-Math.sin((x+off)*b)*16);g.lineTo(VW+20,VH);g.fill()};
 if(D.kind==='cloud'){for(let i=-1;i<VW/150+2;i++){const x=i*150-(o%150),r=hash(i+Math.floor(o/150));disc(g,x,base-70-r*40,74+r*26,'#ffffffcc')}g.fillStyle='#ffffffcc';g.fillRect(0,base-70,VW,VH);return}
 g.globalAlpha=.55;ridge(o*.5+400,190,.004,.013,D.far);g.globalAlpha=1;ridge(o,120,.006,.017,D.far);
}
function plants(D,base,wakeX){
 const cell=165,off=cam*.4,i0=Math.floor(off/cell)-1,i1=Math.ceil((off+VW)/cell)+1;props=[];
 for(let i=i0;i<i1;i++){
  const r=hash(i+7),q=hash(i*3.3+2),x=i*cell-off+q*50+60,ty=q*5|0,h=170+r*170,since=tapped[i]?clock-tapped[i]:9,gust=Math.exp(-(((x-wakeX+40)/70)**2))*13*(mode==='run'?1:0),jig=since<1.1?Math.sin(since*22)*(1.1-since)*16:0;
  const u=clamp((wakeX-x)/110,0,1),on=u>0||since<9,open=tapped[i]?back(clamp(since*2,u,1)):back(u),sway=Math.sin(clock*1.3+i)*(on?6:2)+gust+jig,c=D.bloom[(i%3+3)%3],eye=c==='#ffcf3f'||c==='#ffe36b'?'#8a4b1f':'#ffcf3f';
  if(ty!==4)props.push({i,x:x+sway,y:base-h,r:ty===3?70:62,top:base-h*(ty===3?.55:1)});
  if(ty===3){house(D,x,base,h,r,on,jig);continue}
  if(ty===4){for(let k=-3;k<4;k++){const tip=sway*1.6+(k*3);bone(g,k&1?D.mid:D.midS,11,x+k*15,base+60,x+k*17,base-h*.3,x+k*27+tip,base-h*(.75-Math.abs(k)*.09))}continue}
  if(D.kind==='snow'){pine(D,x,base,h+60,sway,open,i);continue}
  if(D.kind==='cloud'&&ty!==1){orchard(D,x,base,h,sway,open,c);continue}
  bone(g,D.midS,13,x,base+60,x-14,base-h*.5,x+sway,base-h);
  oval(g,x-34,base-h*.35,38,14,.5+sway*.008,D.mid);oval(g,x+32,base-h*.55,36,13,-.5+sway*.008,D.mid);
  const X=x+sway,Y=base-h;
  if(D.night&&open>.3){g.globalAlpha=.22*open;disc(g,X,Y,95,c);g.globalAlpha=1}
  if(open<.12){oval(g,X,Y-14,17,27,0,D.mid);oval(g,X,Y-32,8,12,0,c);if(!on&&(clock*.5+i*.37)%1<.6){g.fillStyle='#ffffffaa';g.font='800 '+(13+((clock*.5+i*.37)%1)*12)+'px Nunito,sans-serif';g.fillText('z',X+16+((clock*.5+i*.37)%1)*18,Y-40-((clock*.5+i*.37)%1)*30)}}
  else if(ty===0){flower(g,X,Y,64*open,shade(c,.86),eye,9,clock*.08+.35);flower(g,X,Y,56*open,c,eye,9,clock*.08);const f=19*open;oval(g,X-f*.3,Y-1,f*.11,f*.17,0,INK);oval(g,X+f*.3,Y-1,f*.11,f*.17,0,INK);g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.arc(X,Y+f*.1,f*.26,.3,Math.PI-.3);g.stroke()}
  else if(ty===1){for(const[d,w]of[[-22,-.35],[22,.35],[0,0]])oval(g,X+d*open,Y-18,24*open,42*open,w*open,d?shade(c,.86):c)}
  else for(let k=0;k<5;k++){const w=30*open*(.6+k*.12),y=Y+k*30,s=k&1?14:-14;oval(g,X-sway*k/6+s,y,w,w*.7,0,k&1?shade(c,.88):c);disc(g,X-sway*k/6+s,y+w*.55,w*.14,eye)}
 }
 g.fillStyle=D.mid;g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW+20;x+=20)g.lineTo(x,base-2-Math.abs(Math.sin((x+off)*.03))*22);g.lineTo(VW+20,VH);g.fill();
}
function house(D,x,base,h,r,on,jig){const w=54+r*22,t=base-h*.55;g.save();g.translate(x,base);g.rotate(jig*.006);g.translate(-x,-base);
 g.fillStyle='#fff2dc';rr(g,x-w*.42,t,w*.84,h,18);g.fill();g.fillStyle='#e8d3b4';rr(g,x-w*.42,t,w*.26,h,[18,0,0,0]);g.fill();
 const cap=D.kind==='snow'?'#3f7fb5':D.kind==='cloud'?'#e5688a':'#d8433f';g.fillStyle=cap;g.beginPath();g.ellipse(x,t+10,w*1.15,w*.95,0,Math.PI,0);g.fill();g.fillStyle=shade(cap,.82);g.beginPath();g.ellipse(x,t+10,w*1.15,w*.95,0,Math.PI,Math.PI*1.32);g.lineTo(x-w*.5,t+10);g.fill();for(const[a,b,s]of[[-.6,-.25,9],[-.1,-.62,12],[.5,-.3,10]])disc(g,x+a*w,t+b*w,s,'#fff');
 if(D.kind==='snow'){g.fillStyle='#fff';g.beginPath();g.ellipse(x,t-w*.32,w*.88,w*.52,0,Math.PI,0);g.fill()}
 disc(g,x+5,t+38,13,D.dark);disc(g,x+5,t+38,10,on?'#ffe36b':'#7a8a94');if(on){disc(g,x+5,t+41,4.5,INK);disc(g,x+2.5,t+37,1.6,INK);disc(g,x+7.5,t+37,1.6,INK);for(let i=0;i<3;i++){const u=(clock*.35+i/3+r)%1;g.globalAlpha=(1-u)*.5;disc(g,x+w*.4+u*20,t-w*.7-u*70,5+u*12,'#fff')}g.globalAlpha=1}g.restore()}
function pine(D,x,base,h,sway,open,i){bone(g,'#6b4a33',16,x,base+50,x,base-20,x,base-40);for(let k=0;k<4;k++){const y=base-30-k*h*.2,w=78-k*16,s=sway*(k+1)*.22;poly(g,k&1?D.mid:D.midS,x-w+s,y,x+s,y-h*.36,x+w+s,y);g.fillStyle='#fff';g.beginPath();g.moveTo(x+s,y-h*.36);g.lineTo(x+s+w*.42,y-h*.2);g.quadraticCurveTo(x+s,y-h*.14,x+s-w*.42,y-h*.2);g.fill();if(open>.1)for(let j=-1;j<2;j++){const c=['#ffcf3f','#e5484d','#7fe0d0'][(i+j+k+9)%3];g.globalAlpha=.3;disc(g,x+s+j*w*.5,y-5,11*open,c);g.globalAlpha=1;disc(g,x+s+j*w*.5,y-5,5.5*open,c)}}if(open>.1)star(g,x+sway*1.1,base-30-h*.98,17*open,'#ffcf3f',Math.sin(clock*2)*.2)}
function orchard(D,x,base,h,sway,open,c){bone(g,'#a8774a',18,x,base+50,x-8,base-h*.4,x+sway*.4,base-h*.7);const X=x+sway,Y=base-h*.9;disc(g,X-34,Y+16,40,D.midS);disc(g,X+34,Y+16,40,D.mid);disc(g,X,Y-10,50,D.mid);disc(g,X-14,Y-24,20,shade(D.mid,1.2));for(const[a,b]of[[-36,20],[-6,-18],[28,2],[2,30],[44,30]]){disc(g,X+a,Y+b,11*open+.1,c);if(open>.3)disc(g,X+a-3,Y+b-4,3,'#ffffffaa')}}
/* the air is never empty, and small things get out of the hero's way */
function air(D,base,hx,hy){const n=calm?6:D.air==='snow'?44:D.air==='firefly'?26:9;
 for(let i=0;i<n;i++){const a=hash(i+3),b=hash(i*7+1);
  if(D.air==='snow'){const x=((a*VW*1.3-cam*.3-clock*22*(.4+b)+Math.sin(clock+i)*20)%(VW+40)+VW+40)%(VW+40)-20,y=(b*VH+clock*48*(.5+a))%(base+60);g.globalAlpha=.85;disc(g,x,y,1.6+a*2.6,'#fff');g.globalAlpha=1;continue}
  let x=((a*VW*1.4-cam*(.25+b*.2)+Math.sin(clock*.6+i)*40)%(VW+80)+VW+80)%(VW+80)-40,y=base*(.18+b*.55)+Math.sin(clock*1.7+i*2)*24;const dx=x-hx,dy=y-hy,d=Math.hypot(dx,dy);if(d<130){x+=dx/d*(130-d);y+=dy/d*(130-d)-20}
  if(D.air==='firefly'){g.globalAlpha=.25+.55*Math.abs(Math.sin(clock*1.5+i));disc(g,x,y,8,'#ffe36b55');disc(g,x,y,2.6,'#ffe36b');g.globalAlpha=1}
  else if(D.air==='butterfly'){const w=Math.abs(Math.sin(clock*11+i))*.9+.1,c=D.bloom[i%2];for(const s of[-1,1]){oval(g,x+s*6*w,y-3,7*w,8,s*.5,c);oval(g,x+s*5*w,y+6,5*w,5.5,-s*.4,shade(c,.86))}g.fillStyle=INK;g.fillRect(x-1.2,y-7,2.4,15)}
  else if(D.air==='seed'){g.strokeStyle='#ffffffcc';g.lineWidth=1.4;g.beginPath();for(let k=-2;k<3;k++){g.moveTo(x,y);g.lineTo(x+k*4,y-11+Math.abs(k)*1.6)}g.moveTo(x,y);g.lineTo(x+1,y+8);g.stroke()}
  else if(i<5){const c=['#e5484d','#ffcf3f','#5dbb8d','#ff8fb0'][i%4],s=.8+a*.7;oval(g,x,y,17*s,21*s,0,c);oval(g,x-6*s,y-8*s,4*s,6*s,.5,'#ffffff77');g.strokeStyle='#ffffffcc';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y+21*s);g.quadraticCurveTo(x+6,y+38*s,x-2,y+54*s);g.stroke()}}}
function boss(g,k,s,talk){ /* origin at the feet, about 210 tall */
 const c=BOSS[k].col,d=shade(c,.78),l=shade(c,1.3),t=clock,happy=bossMood>0,hurtN=W.boss&&W.boss.hurt>0,b=Math.sin(t*(happy?7:3))*(happy?9:4),open=talk&&Math.sin(t*20)>0;
 g.save();g.scale(s,s);g.translate(0,-Math.abs(b));if(hurtN)g.rotate(Math.sin(t*40)*.06);g.lineCap='round';g.lineJoin='round';
 const wave=happy?Math.sin(t*9)*.5-2.4:Math.sin(t*3)*.2-.7,limb=(x,y,sg,len,w,col)=>{const a=sg*wave;bone(g,col,w,x,y,x+sg*len*.6,y+len*.2,x+Math.sin(-a)*sg*sg*len*.9*1,y+Math.cos(a)*len*.9);disc(g,x+Math.sin(-a)*len*.9,y+Math.cos(a)*len*.9,w*.72,col)};
 if(k===0){for(const sg of[-1,1])for(let j=0;j<3;j++)bone(g,INK,9,sg*50,-60-j*32,sg*92,-76-j*34,sg*(96+Math.sin(t*6+j)*5),-34-j*36);oval(g,0,-92,82,88,0,d);oval(g,6,-96,74,80,0,c);g.strokeStyle=d;g.lineWidth=6;g.beginPath();g.moveTo(4,-172);g.quadraticCurveTo(12,-90,4,-14);g.stroke();for(const[a,e,r]of[[-40,-120,13],[46,-126,12],[-48,-70,10],[52,-72,11]])disc(g,a,e,r,l);disc(g,0,-168,48,INK);bone(g,INK,7,-20,-205,-34,-236,-50,-236);bone(g,INK,7,20,-205,34,-236,50,-236);poly(g,'#f5a8c0',-46,-196,40,-226,58,-252,-14,-236);disc(g,60,-254,10,'#fff')}
 else if(k===1){for(const sg of[-1,1]){oval(g,sg*76,-34,36,46,sg*.4,d);oval(g,sg*88,-6,38,11,0,d)}oval(g,0,-74,92,76,0,c);oval(g,0,-56,64,54,0,'#dff0b0');limb(-70,-96,-1,58,17,d);limb(70,-96,1,58,17,d);oval(g,0,-150,84,54,0,c);disc(g,-42,-194,27,c);disc(g,42,-194,27,c);poly(g,'#ffcf3f',-30,-204,-36,-246,-14,-226,0,-252,14,-226,36,-246,30,-204)}
 else if(k===2){const w=Math.sin(t*10)*.12;for(const sg of[-1,1]){g.save();g.scale(sg,1);g.rotate(w);oval(g,78,-150,72,56,-.5,d);oval(g,78,-150,56,42,-.5,l);disc(g,88,-154,20,c);disc(g,88,-154,10,'#fff2dc');oval(g,60,-74,48,38,.5,d);oval(g,60,-74,34,26,.5,l);g.restore()}oval(g,0,-90,40,80,0,'#fff2dc');for(let j=0;j<4;j++)oval(g,0,-40-j*26,38-j*2,7,0,'#ecd6b8');disc(g,0,-172,44,'#fff2dc');for(const sg of[-1,1]){bone(g,INK,4,sg*14,-210,sg*28,-240,sg*50,-244);for(let j=0;j<4;j++)bone(g,INK,3,sg*(24+j*7),-236-j*2,sg*(24+j*7),-228-j*2,sg*(30+j*7),-222-j*2)}}
 else if(k===3){for(const sg of[-1,1])oval(g,sg*36,-8,34,15,0,d);limb(-74,-120,-1,84,30,d);limb(74,-120,1,84,30,d);g.fillStyle=c;g.beginPath();for(let j=0;j<=26;j++){const a=j/26*TAU,m=j&1?1:1.09;g.lineTo(Math.cos(a)*86*m,-104+Math.sin(a)*100*m)}g.fill();oval(g,0,-84,52,58,0,l);oval(g,0,-160,54,42,0,'#e8f6ff');for(const sg of[-1,1])poly(g,'#fff2dc',sg*44,-196,sg*74,-222,sg*62,-184);g.fillStyle='#e5484d';rr(g,-62,-122,124,20,10);g.fill();rr(g,28,-112,22,52,8);g.fill()}
 else{for(const[a,e,r]of[[-74,-96,48],[74,-96,50],[-38,-146,58],[42,-150,56],[0,-88,72]])disc(g,a,e+4,r+3,d);for(const[a,e,r]of[[-72,-100,46],[74,-100,47],[-36,-148,55],[42,-152,53],[0,-94,70]])disc(g,a,e,r,happy?shade(c,1.75):c);if(!happy)for(let j=0;j<3;j++){const x=-46+j*46,o=(t*2+j*.4)%1;if(o<.6)poly(g,'#ffcf3f',x,-38,x+18,-38,x+7,-14,x+19,-14,x-6,24,x+2,-4,x-10,-4)}else{for(let j=0;j<4;j++)oval(g,-50+j*32,-20+((t*60+j*20)%40),4,8,0,'#7fd0f0')}}
 const fy=[-170,-194,-176,-164,-112][k],ex=[18,42,17,20,24][k],er=[13,17,12,11,14][k];
 for(const sg of[-1,1]){const x=sg*ex;disc(g,x,fy,er+3,'#fff');if(happy){g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.arc(x,fy+4,er*.7,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{const lookx=-er*.35;disc(g,x+lookx,fy+1,er*.55,INK);disc(g,x+lookx+3,fy-3,er*.18,'#fff');bone(g,k===0?'#f5a8c0':INK,6,x-er*1.1,fy-er*1.15-sg*-5,x,fy-er*.95,x+er*1.1,fy-er*1.15+sg*-5)}}
 const my=[-144,-142,-150,-136,-76][k],mw=[14,34,11,18,22][k];if(open||hurtN){oval(g,0,my,mw*.8,mw*.62,0,'#8c2438');oval(g,0,my+mw*.3,mw*.45,mw*.22,0,'#ff8a9a')}else{g.strokeStyle=k===0?'#fff':INK;g.lineWidth=5;g.beginPath();happy?g.arc(0,my-mw*.6,mw,.35,Math.PI-.35):g.arc(0,my+mw*.9,mw,Math.PI+.5,TAU-.5);g.stroke()}
 if(happy)for(const sg of[-1,1])oval(g,sg*(ex+er+4),fy+er+4,8,5,0,'#ff6f7f77');g.restore();
}
function foeArt(h,D){const K=place;
 if(h.t==='tack'){if(K===4){for(let a=0;a<h.w-8;a+=22){const x=h.x+a+12,s=Math.sin(clock*18+a)*3;poly(g,'#ffcf3f',x-3,h.y-27+s,x+6,h.y-15,x+1,h.y-14,x+6,h.y,x-6,h.y-11,x-1,h.y-12);disc(g,x,h.y-3,8,'#8fa2c4')}return}
  if(K===3){for(let a=0;a<h.w-8;a+=15){const x=h.x+a+4;poly(g,'#7cc4e8',x,h.y+2,x+7,h.y-28+(a%2)*8,x+14,h.y+2);poly(g,'#d6f1ff',x+4,h.y,x+7,h.y-26+(a%2)*8,x+8,h.y)}return}
  for(let a=0;a<h.w-10;a+=23){const x=h.x+a+12,c=['#8a5cc2','#d64f86','#7fe0d0'][K];bone(g,'#2c6b3a',4,x,h.y,x,h.y-6,x,h.y-12);for(let k=0;k<7;k++){const q=Math.PI+k*Math.PI/6;bone(g,c,3,x,h.y-13,x,h.y-13,x+Math.cos(q)*12,h.y-13+Math.sin(q)*14)}disc(g,x,h.y-10,6,'#2c6b3a')}}
 else if(h.t==='pipe'){const cx=h.x+h.w/2;if(K===4){for(const[a,b,r]of[[8,-150,26],[34,-160,32],[58,-148,26],[16,-112,28],[46,-108,30],[30,-80,30]])disc(g,h.x+a,h.y+b,r,'#5a6b94');for(let k=0;k<3;k++)poly(g,'#ffcf3f',h.x+6+k*20,h.y-62,h.x+20+k*20,h.y-62,h.x+13+k*20,h.y-52,h.x+20+k*20,h.y-52,h.x+8+k*20,h.y-36,h.x+11+k*20,h.y-48,h.x+4+k*20,h.y-48);disc(g,cx-10,h.y-112,4,'#fff');disc(g,cx+12,h.y-112,4,'#fff');return}
  if(K===3){g.fillStyle='#fff';rr(g,h.x-8,h.y-900,h.w+16,752,14);g.fill();for(let k=0;k<4;k++){const x=h.x+2+k*16,l=k&1?-38:-52;poly(g,'#7cc4e8',x-4,h.y-150,x+16,h.y-150,x+7,h.y+l);poly(g,'#d6f1ff',x+1,h.y-150,x+7,h.y-150,x+7,h.y+l-10)}return}
  bone(g,D.dark,9,h.x+12,h.y-900,h.x+4,h.y-500,h.x+20,h.y-150);bone(g,D.dark,9,h.x+h.w-12,h.y-900,h.x+h.w+4,h.y-500,h.x+h.w-20,h.y-150);const a=['#2c6b3a','#1f6f6b','#174159'][K],b=shade(a,1.18);for(let k=0;k<9;k++){const r=hash(k+h.x);oval(g,h.x+12+(k%3)*20,h.y-152+(k/3|0)*42,21,24,r,k&1?a:b)}for(let k=0;k<5;k++)poly(g,K===2?'#ff8f8f':'#e5484d',h.x+4+k*12,h.y-48,h.x+16+k*12,h.y-48,h.x+10+k*12,h.y-35)}
 else if(h.t==='drone'){const r=hrect(h,t),x=r[0]+17,y=r[1]+14,f=Math.sin(clock*40)*.3;
  if(K===2){const w=.35+Math.abs(Math.sin(clock*14))*.65;for(const s of[-1,1])oval(g,x+s*13*w,y-3,15*w,16,s*.4,'#c9b6e8');oval(g,x,y,7,13,0,'#6b5a94');disc(g,x-2,y-10,2,'#fff');disc(g,x+3,y-10,2,'#fff');return}
  if(K===3||K===4){const w=Math.sin(clock*12)*12;poly(g,K===3?'#2f5f86':'#e5688a',x+4,y-2,x+16,y-14-w,x+20,y);oval(g,x,y,19,14,0,K===3?'#3f7fb5':'#ff8fb0');oval(g,x-3,y+5,11,7,0,'#fff');poly(g,'#ff9f2e',x-17,y-4,x-29,y,x-17,y+4);disc(g,x-9,y-4,2.6,INK);return}
  oval(g,x+2,y-17,8,14,.5+f,'#ffffffcc');oval(g,x+11,y-15,7,12,.9+f,'#ffffffcc');oval(g,x,y,20,14,0,K?'#58bfe0':'#ffcf3f');g.fillStyle=INK;g.fillRect(x+1,y-13,5,26);g.fillRect(x+10,y-10,4,20);disc(g,x-10,y-2,3,INK);bone(g,INK,2.5,x-16,y-8,x-12,y-7,x-7,y-6)}
 else if(h.t==='roll'){const x=rollX(h,t)+22,y=h.y-20,a=-(x)/20;g.save();g.translate(x,y);oval(g,0,20,22,4,0,'#16324a33');g.rotate(a);if(K===3){disc(g,0,0,21,'#ffffff');disc(g,0,0,17,'#e3f2fb');for(const[q,r]of[[-6,-5],[7,3],[-2,9]])disc(g,q,r,3,'#b9d9ec')}else if(K===4){for(let k=0;k<5;k++)disc(g,Math.cos(k*1.26)*11,Math.sin(k*1.26)*11,11,'#8fa2c4');disc(g,0,0,12,'#8fa2c4');disc(g,-5,-2,2.4,INK);disc(g,6,-2,2.4,INK)}else{disc(g,0,0,19,'#b9803f');g.fillStyle='#7a4a2c';g.beginPath();g.arc(0,0,20.5,Math.PI,0);g.fill();poly(g,'#7a4a2c',-3,-18,0,-29,5,-19);disc(g,-6,6,2.4,INK);disc(g,6,6,2.4,INK)}g.restore()}
 else if(h.t==='spout'){const H2=gush(h,t);g.fillStyle='#8fdcf2';rr(g,h.x+6,h.y-H2,h.w-12,H2,8);g.fill();g.fillStyle='#d6f6ff';g.fillRect(h.x+12,h.y-H2+4,5,H2-6);for(const s of[-1,0,1])disc(g,h.x+h.w/2+s*13,h.y-H2+Math.abs(s)*5,10,s?'#bfeaff':'#d6f6ff');oval(g,h.x+h.w/2,h.y,36,6,0,'#58bfe0')}
 else{const a=angle(h,t),x=h.x+Math.sin(a)*h.l,y=h.y+Math.cos(a)*h.l;bone(g,D.dark,12,h.x,h.y-700,h.x,h.y-300,h.x,h.y);bone(g,D.dark,4,h.x,h.y,h.x,h.y,x,y);for(let k=0;k<10;k++){const q=k/10*TAU+a;poly(g,K===3?'#7cc4e8':'#7da83a',x+Math.cos(q-.25)*17,y+Math.sin(q-.25)*17,x+Math.cos(q)*27,y+Math.sin(q)*27,x+Math.cos(q+.25)*17,y+Math.sin(q+.25)*17)}disc(g,x,y,19,K===3?'#b9e4f7':'#94c24a');disc(g,x-6,y-6,4,'#ffffffaa')}
}
function trailArt(){const T=TRAILS[S.hero.t][0];if(calm||W.v<30)return;
 if(T==='Splashes'){if(p.on)for(let i=0;i<5;i++){const u=(clock*2.6+i/5)%1;g.globalAlpha=1-u;disc(g,p.x-12-u*40,p.y-4-Math.sin(u*Math.PI)*(12+i*5),5*(1-u*.5),place===3?'#ffffff':'#bfeaff')}g.globalAlpha=1;return}
 for(let i=trail.length-1,k=0;i>4;i-=11,k++){const[x,y]=trail[i],u=k/8;if(u>1)break;const Y=y+Math.sin(x*.05)*9,X=x-20,c=['#ff8fb0','#ffcf3f','#7fe0d0'][Math.floor(x/60)%3];g.globalAlpha=1-u;if(T==='Petals')oval(g,X,Y,8,4.5,x*.04,c);else if(T==='Bubbles'){g.strokeStyle='#ffffff';g.lineWidth=2;g.fillStyle='#bfeaff66';g.beginPath();g.arc(X,Y-u*20,5+(i%3)*3,0,TAU);g.fill();g.stroke()}else if(T==='Stars')star(g,X,Y,9,c,x*.03);else note(g,X,Y,11,c)}g.globalAlpha=1}
function bell(x,y,s){g.save();g.translate(x,y);g.rotate(Math.sin(clock*9)*.25);g.scale(s,s);disc(g,0,0,30,'#ffffff77');g.fillStyle='#ffcf3f';g.beginPath();g.moveTo(-19,13);g.quadraticCurveTo(-13,6,-12,-6);g.quadraticCurveTo(-10,-19,0,-19);g.quadraticCurveTo(10,-19,12,-6);g.quadraticCurveTo(13,6,19,13);g.fill();disc(g,0,16,5,'#b8741a');oval(g,-5,-6,2.6,7,.2,'#fff2b8');g.fillStyle='#e8a91f';g.fillRect(-19,10,38,4);g.restore()}
function render(dt){
 const play=inRun(),D=DIST[place];
 const wantZ=calm||!play?1:mode==='cut'||mode==='talk'?(W.boss&&W.boss.on&&!endT?1.12:1.6):mode==='quiz'?1.25:endT?1.22:1;Z+=(wantZ-Z)*Math.min(1,dt*(mode==='run'?2.4:3));
 const bars=mode==='cut'||(endT&&mode==='run')?1:0;bar+=(bars-bar)*Math.min(1,dt*5);
 g.setTransform(sc,0,0,sc,0,0);
 const px=play?Math.min(VW*.27,250):VW*(VW<700?.5:.7),base=VH*(VH>760?(play?.6:.76):.7);if(play)cam=p.x-px;else cam+=calm?0:dt*14;
 const cy=base-camY,sky=g.createLinearGradient(0,0,0,base);sky.addColorStop(0,D.sky[0]);sky.addColorStop(1,D.sky[1]);g.fillStyle=sky;g.fillRect(0,0,VW,VH);
 /* camera: zoom about the hero */
 const focusX=W.boss&&W.boss.on&&(mode==='cut'||mode==='talk')&&!endT?VW*.8:px+60,focusY=play?cy+p.y-60:cy-60;g.save();g.translate(focusX,focusY);g.scale(Z,Z);g.translate(-focusX,-focusY);if(shake>0)g.translate(Math.sin(clock*90)*6*shake/.3,Math.cos(clock*77)*4*shake/.3);
 disc(g,VW*.8,base*.27,Math.min(64,VW*.1)*1.5,D.sun+'44');disc(g,VW*.8,base*.27,Math.min(64,VW*.1),D.sun);
 if(D.night)for(let i=0;i<40;i++){g.globalAlpha=.3+.6*Math.abs(Math.sin(clock*.8+i));disc(g,hash(i)*VW,hash(i+40)*base*.6,1.3+hash(i+9),'#fff')}
 else for(let i=0;i<5;i++){const x=((i*330+hash(i)*120-cam*.05-clock*6)%(VW+300)+VW+300)%(VW+300)-150,y=50+hash(i+9)*130;g.globalAlpha=.85;oval(g,x,y,58,20,0,'#fff');disc(g,x-14,y-14,22,'#fff');disc(g,x+16,y-10,17,'#fff')}g.globalAlpha=1;
 hills(D,base-camY*.2);plants(D,base+30-camY*.5,px+20);air(D,base,px,play?cy+p.y-30:-999);
 g.save();g.translate(-cam,cy);const L=cam-120,Rr=cam+VW+120,vis=o=>o.x+(o.w||60)>L&&o.x<Rr,mid=cam+px+(play?0:60);
 if(play&&!W.L.endless&&W.end<Rr+300){const x=W.end+190,y=W.P[W.P.length-1].y,o=endT?back(clamp((t-endT)*.9-.15,0,1)):0;bone(g,D.midS,30,x,y+10,x-34,y-150,x,y-290);oval(g,x-70,y-90,80,26,.5,D.mid);oval(g,x+66,y-140,76,24,-.5,D.mid);
  if(o<.1){oval(g,x,y-320,44,72,Math.sin(clock*2)*.04,D.mid);oval(g,x,y-365,20,34,0,D.bloom[0])}else{const c=D.bloom[place===3?2:0];for(let k=0;k<12&&!calm;k++){g.save();g.translate(x,y-310);g.rotate(k/12*TAU+clock*.2);poly(g,'#ffffff26',-16,-90,16,-90,60,-560*o,-60,-560*o);g.restore()}flower(g,x,y-310,178*o,shade(c,.84),'#ffcf3f',12,clock*.1+.26);flower(g,x,y-310,142*o,c,'#ffcf3f',12,clock*.1);for(const s of[-1,1]){oval(g,x+s*17*o,y-318,5*o,7*o,0,INK);disc(g,x+s*17*o+2,y-321,2*o,'#fff');oval(g,x+s*30*o,y-303,6*o,4*o,0,'#ff6f7f88')}g.strokeStyle=INK;g.lineWidth=5*o;g.lineCap='round';g.beginPath();g.arc(x,y-308,14*o,.3,Math.PI-.3);g.stroke()}}
 for(const q of W.P){if(!vis(q))continue;const wk=clamp(mid-q.x,0,q.w);
  if(q.g){g.fillStyle=D.body;g.fillRect(q.x,q.y,q.w,900);g.fillStyle=D.dark;g.fillRect(q.x,q.y,9,900);
   for(let i=Math.max(0,Math.floor((L-q.x)/130));i*130+90<q.w&&q.x+i*130<Rr;i++){const s=hash(i+q.x);if(D.kind==='cloud'){disc(g,q.x+50+i*130,q.y+58+s*40,24+s*16,'#ffffff66')}else{oval(g,q.x+40+i*130,q.y+60+s*50,15+s*12,9+s*5,.2,D.dark);if(s>.6)oval(g,q.x+92+i*130,q.y+122,17,8,0,'#ffffff30')}}
  }else if(D.kind==='cloud'){for(let a=20;a<q.w;a+=34)disc(g,q.x+a,q.y+18,20,'#ffffff')}
  else{const c=D.kind==='snow'?'#8fc3dd':shade(D.top,.7);oval(g,q.x+q.w/2,q.y+9,q.w/2+4,20,0,c);bone(g,c,8,q.x+q.w/2,q.y+20,q.x+q.w/2+18,q.y+160,q.x+q.w/2-6,q.y+900)}
  g.fillStyle=D.top;rr(g,q.x-6,q.y,q.w+12,18,9);g.fill();
  if(q.g){g.beginPath();for(let a=q.x+8+Math.max(0,Math.floor((L-q.x)/26))*26;a<q.x+q.w-8&&a<Rr;a+=26){g.moveTo(a+12,q.y+15);g.arc(a,q.y+15,12,0,Math.PI)}g.fill()}
  for(let a=Math.max(0,Math.floor((L-q.x)/58));a*58+24<wk&&q.x+a*58<Rr;a++){const fx=q.x+24+a*58,s=back(clamp((mid-fx)/70,0,1)),r=hash(a+q.x),c=D.bloom[a%3],lean=Math.sin(clock*2+a)*2+Math.exp(-(((fx-mid+30)/40)**2))*7,st=shade(D.kind==='garden'?D.top:D.mid,.75);bone(g,st,2.5,fx,q.y+2,fx,q.y-5,fx-lean,q.y-10*s-r*6);flower(g,fx-lean,q.y-11*s-r*6,8*s+.1,c==='#ffffff'&&D.top==='#ffffff'?'#8fc8ff':c,c==='#ffcf3f'?'#8a4b1f':'#ffcf3f',6,r)}
 }
 if(play){
 for(const s of W.T)if(s.x>L-500&&s.x<Rr){g.font='800 19px Nunito,sans-serif';const w=g.measureText(s.s).width+30;g.fillStyle='#8a5a33';g.fillRect(s.x+w/2-4,s.y+30,8,-s.y-28);g.fillStyle='#fffbea';rr(g,s.x,s.y-8,w,42,12);g.fill();g.fillStyle=INK;g.fillText(s.s,s.x+15,s.y+20)}
 if(S.quiz)for(const a of W.A)if(vis(a)){const y=(W.P.find(q=>q.g&&a.x>=q.x&&a.x<=q.x+q.w)||{y:0}).y;bone(g,'#8a5a33',9,a.x,y,a.x,y-40,a.x,y-70);disc(g,a.x,y-96,31,a.off?'#5dbb8d':'#2f8fd0');disc(g,a.x,y-96,25,'#fff');g.fillStyle=a.off?'#2b7a3f':'#1f6fae';g.font='400 32px Chango,sans-serif';g.textAlign='center';g.fillText(a.off?'!':'?',a.x,y-84);g.textAlign='left'}
 for(const j of W.J)if(vis(j)){const s=clamp((p.x-j.x)/60,0,1)*(p.pad?1:0),c=['#e5484d','#3f9a72','#8f7fe0','#3f7fb5','#ff8fb0'][place];g.fillStyle='#fff2dc';rr(g,j.x+13,j.y-20,18,20,5);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(j.x+22,j.y-14,34,20+s*8,0,Math.PI,0);g.fill();disc(g,j.x+10,j.y-22,4,'#fff');disc(g,j.x+28,j.y-26,5,'#fff')}
 for(const b of W.B)if(vis(b)&&!b.off){flower(g,b.x+22,b.y-54+Math.sin(clock*4+b.x)*2,15,'#ffcf3f','#8a4b1f',7,clock*.5);poly(g,'#d9703f',b.x+3,b.y-36,b.x+41,b.y-36,b.x+35,b.y,b.x+9,b.y);poly(g,'#b5552c',b.x+3,b.y-36,b.x+13,b.y-36,b.x+16,b.y,b.x+9,b.y);g.fillStyle='#e8875a';rr(g,b.x,b.y-44,44,11,4);g.fill()}
 /* the grumpy sleeper runs ahead and lobs trouble that lands before the hero arrives */
 const B=W.boss;if(B&&B.on){const far=cam+Math.min(VW-(VW<700?90:150),px+520*Math.max(1,VW/960)),tx=endT?W.end+330:far;bossX=B.seen?bossX+(tx-bossX)*Math.min(1,dt*4):tx+500;B.seen=1;const bh=B.y0||0;
  g.save();g.translate(bossX,0);if(!endT&&mode==='run')g.translate(0,-Math.abs(Math.sin(clock*6))*16);boss(g,place,VW<700?.72:1,mode==='talk'&&UI.speaker==='boss');g.restore()}
 for(const h of W.H){if(h.off||!vis({x:h.x-240,w:480}))continue;
  if(h.thrown&&B){const lead=(h.x-p.x)/Math.max(60,W.v),u=clamp((1.75-lead)/.65,0,1);if(!B.on||u<=0)continue;if(u<1){const x=bossX+(h.x-bossX)*u,y=-150*(1-u)-Math.sin(u*Math.PI)*110;g.save();g.translate(x,y);g.rotate(u*9);disc(g,0,0,17,BOSS[place].col);disc(g,-5,-5,5,'#ffffff88');g.restore();continue}}
  foeArt(h,D)}
 for(const c of W.C)if(!c.off&&vis(c)){const y=c.y+Math.sin(clock*3+c.x)*2;if(D.night){g.globalAlpha=.35;disc(g,c.x,y,17,'#ffd0d0');g.globalAlpha=1}disc(g,c.x-4,y+2,8,'#c8323f');disc(g,c.x+5,y+2,8,'#e5484d');disc(g,c.x,y-4,8,'#f0686b');disc(g,c.x-2,y-7,2.4,'#fff');oval(g,c.x+4,y-13,6,3,-.5,'#69b547')}
 for(const c of W.K)if(!c.off&&vis(c)){const y=c.y+Math.sin(clock*3)*5;disc(g,c.x,y,29,'#ffffff77');g.fillStyle='#e5484d';g.beginPath();g.moveTo(c.x,y+24);g.bezierCurveTo(c.x-34,y+2,c.x-20,y-18,c.x,y-12);g.bezierCurveTo(c.x+20,y-18,c.x+34,y+2,c.x,y+24);g.fill();for(const[a,b]of[[-9,-2],[3,-4],[-2,7],[10,3]])oval(g,c.x+a,y+b,1.6,2.6,0,'#ffe9a0');for(const a of[-.9,0,.9])oval(g,c.x+Math.sin(a)*8,y-14,8,3.6,a,'#4f9c3a')}
 for(const c of W.E)if(!c.off&&vis(c)&&B.hp>0)bell(c.x,c.y+Math.sin(clock*4)*5,1);
 for(const r of ringing){const u=r.u;bell(r.x+(bossX-r.x)*u,r.y+(-130-r.y)*u-Math.sin(u*Math.PI)*130,1+u*.3)}
 for(const c of W.N)if(!c.off&&vis(c)){const y=c.y+Math.sin(clock*2.4+c.i)*5;g.save();g.translate(c.x,y);g.rotate(Math.sin(clock*2+c.i)*.09);g.fillStyle='#16324a';rr(g,-23,-21,46,46,12);g.fill();g.fillStyle='#fffbea';rr(g,-23,-24,46,45,12);g.fill();g.fillStyle=['#c8323f','#1f6fae','#2b7a3f'][c.i%3];g.font='400 29px Chango,sans-serif';g.textAlign='center';g.fillText(c.ch,0,9);g.restore()}
 W.G.forEach((c,i)=>{if(c.off||!vis(c))return;g.globalAlpha=(S.gears[lvl]||[]).includes(i)?.55:1;const y=c.y+Math.sin(clock*2+i)*6;disc(g,c.x,y,32+Math.sin(clock*5)*2,'#ffffff88');disc(g,c.x+15,y,9,INK);oval(g,c.x-2,y,21,18,0,'#ffb91f');oval(g,c.x-8,y-8,6,4,-.5,'#ffe9a0');g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(c.x-22,y);g.lineTo(c.x+17,y);g.stroke();for(const[a,b]of[[-10,-8],[4,-9],[-10,8],[4,9]])disc(g,c.x+a,y+b,3.4,INK);g.globalAlpha=1});
 trailArt();
 const gy=(W.P.find(q=>q.x<=p.x+16&&q.x+q.w>=p.x-16&&q.y>=p.y-2)||{}).y;if(gy!=null&&p.carry<=0){const k=clamp(1-(gy-p.y)/300,.25,1);g.globalAlpha=.22*k;oval(g,p.x+2,gy+4,24*k,6*k,0,INK);g.globalAlpha=1}
 if(S.hero.e){const q=trail[Math.max(0,trail.length-26)]||[p.x-60,p.y-20],fly=PETS[S.hero.e][0]!=='Duckling'&&PETS[S.hero.e][0]!=='Snail',X=Math.min(q[0]-18,p.x-46);g.save();g.translate(X,fly?q[1]-34+Math.sin(clock*4)*7:q[1]+12);pet(g,S.hero.e,clock);g.restore()}
 g.save();g.translate(p.x,p.y);if(inv>0&&!endT&&p.carry<=0){g.globalAlpha=.35+.2*Math.sin(clock*18);g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.arc(0,-34,48,0,TAU);g.stroke();g.globalAlpha=1}
 if(p.carry>0||p.ev.includes('hover')){const c=COAT[S.hero.c];bone(g,INK,3.5,12,-28,12,-60,12,-112);g.fillStyle=c;g.beginPath();g.arc(12,-96,42,Math.PI,0);g.fill();g.fillStyle=shade(c,.82);g.beginPath();g.ellipse(12,-96,15,42,0,Math.PI,0);g.fill()}
 const still=mode==='cut'||mode==='talk'||mode==='quiz'||mode==='end';
 critter(g,S.hero,{t:clock,ph:p.x*.052,air:!p.on,vy:p.vy,slide:p.on&&p.sl>0,spin:p.st?0:anim.spin,sq:anim.sq,mood:endT&&W.v<60?'cheer':anim.ouch>0?'ouch':still&&p.on?'idle':'run'});g.restore();
 for(const q of parts){g.globalAlpha=clamp(q.l*3,0,1);q.k==='star'?star(g,q.x,q.y,q.r*1.9,q.c,q.a+q.l*4):q.k==='petal'?oval(g,q.x,q.y,q.r*1.8,q.r,q.a+q.l*3,q.c):disc(g,q.x,q.y,q.r,q.c)}g.globalAlpha=1;
 if(bub&&bub.l>0&&mode==='run'){const a=clamp(bub.l*4,0,1);g.save();g.globalAlpha=a;g.font='800 20px Nunito,sans-serif';const w=g.measureText(bub.s).width+28,x=Math.min(p.x+26,cam+VW-w-8),y=p.y-128;g.fillStyle='#ffffff';rr(g,x,y,w,38,19);g.fill();poly(g,'#ffffff',p.x+44,y+34,p.x+62,y+34,p.x+38,y+52);g.fillStyle=INK;g.fillText(bub.s,x+14,y+26);g.restore()}
 }else{let gy=0;for(const q of W.P)if(q.g&&q.x<=cam+px&&q.x+q.w>cam+px)gy=q.y;if(mode==='title'){g.save();g.translate(cam+px,gy);g.scale(2.7,2.7);g.globalAlpha=.2;oval(g,2,3,24,5,0,INK);g.globalAlpha=1;if(S.hero.e){g.save();g.translate(-46,-46+Math.sin(clock*3)*4);pet(g,S.hero.e,clock);g.restore()}critter(g,S.hero,{t:clock,ph:clock*7,mood:tapped.hero&&clock-tapped.hero<1.4?'cheer':'idle'});g.restore()}
  if(cam>W.end-VW)cam=0}
 g.restore();
 /* blurred-looking leaves close to the camera give the scene depth */
 if(play&&!calm)for(let i=0;i<4;i++){const w=VW+500,x=((i*430+hash(i+3)*160-cam*1.5)%w+w)%w-250,y=VH+24;for(const s of[-1,0,1])oval(g,x+s*46,y-22,28,92,s*.55,i&1?shade(D.kind==='cloud'?'#bfe0f2':D.midS,.8):shade(D.kind==='cloud'?'#d3ebf8':D.mid,.72))}
 g.restore();
 if(bar>.01){g.fillStyle=INK;g.fillRect(0,0,VW,VH*.09*bar);g.fillRect(0,VH-VH*.09*bar,VW,VH*.09*bar+1)}
}
/* tapping the scenery: it wobbles, wakes up and gives a berry the first time */
function poke(ex,ey){const k=dpr/sc,x=ex*k,y=ey*k;
 if(mode==='title'&&Math.abs(x-VW*(VW<700?.5:.7))<90&&y>VH*.35){tapped.hero=clock;Snd.kid(pick([...CHEERS.jump,...(like()?like().cheer:[])]),1);return true}
 for(const q of props)if(Math.abs(x-q.x)<q.r&&y>q.top-60&&y<q.top+90){const first=!tapped[q.i];tapped[q.i]=clock;Snd.fx('berry',(q.i%6+6)%6);if(first&&mode==='run'){cogs++;puff(p.x+(x-Math.min(VW*.27,250)),y-(VH*(VH>760?.6:.7)-camY),12,'#ffcf3f',220,'star')}return true}
 return false}
