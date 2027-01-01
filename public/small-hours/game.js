(()=>{var Ip=Object.defineProperty;var Os=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var ks=(i,t)=>{for(var e in t)Ip(i,e,{get:t[e],enumerable:!0})};function Pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Yr("canvas");return i.style.display="block",i}function Nh(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=nf(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=nf(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in Fu||(Fu[t]=!0,qt(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Np(i,t){return(i%t+t)%t}function Sc(i,t,e){return(1-e)*i+e*t}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Op(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:ku,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:ku,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}function Lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function tm(i,t,e,n,s,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vi,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",c,co);let u=tm(i,t,e,n,oo,lo,co,Qu);if(u){let f=new F;Jr.getBarycoord(Qu,oo,lo,co,f),s&&(i.getVertexAttribute("uv",o,ho),i.getVertexAttribute("uv",l,uo),i.getVertexAttribute("uv",c,fo),u.uv=new ct().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),r&&(i.getVertexAttribute("uv1",o,ho),i.getVertexAttribute("uv1",l,uo),i.getVertexAttribute("uv1",c,fo),u.uv1=new ct().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),a&&(i.getVertexAttribute("normal",o,Zu),i.getVertexAttribute("normal",l,Ku),i.getVertexAttribute("normal",c,ju),u.normal=new F().addScaledVector(Zu,f.x).addScaledVector(Ku,f.y).addScaledVector(ju,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Jr.getNormal(oo,lo,co,h.normal),u.face=h,u.barycoord=f}return u}function bo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(Wo,Xo,Yc,sd)>n)return;Yc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yc);if(!(c<t.near||c>t.far))return{distance:c,point:sd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function cd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function im(i,t){let e=1-i;return e*e*t}function sm(i,t){return 2*(1-i)*i*t}function rm(i,t){return i*i*t}function Gr(i,t,e,n){return im(i,t)+sm(i,e)+rm(i,n)}function am(i,t){let e=1-i;return e*e*e*t}function om(i,t){let e=1-i;return 3*e*e*i*t}function lm(i,t){return 3*(1-i)*i*i*t}function cm(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return am(i,t)+om(i,e)+lm(i,n)+cm(i,s)}function hm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=of(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=mm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return oa(r,a,e,o,l,c,0),a}function of(i,t,e,n,s){let r;if(s===Am(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&hr(r,r.next)&&(ca(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(hr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ca(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&bm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dm(i,n,s,r):um(i)){t.push(l.i,i.i,c.i),ca(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fm(_s(i),t),oa(i,t,e,n,s,r,2)):a===2&&pm(i,t,e,n,s,r):oa(_s(i),t,e,n,s,r,1);break}}}function um(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Hr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),g=Math.max(o,l,c),m=Math.max(u,f,h),x=eh(d,p,t,e,n),v=eh(g,m,t,e,n),A=i.prevZ,_=i.nextZ;for(;A&&A.z>=x&&_&&_.z<=v;){if(A.x>=d&&A.x<=g&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Hr(o,u,l,f,c,h,A.x,A.y)&&Oe(A.prev,A,A.next)>=0||(A=A.prevZ,_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Hr(o,u,l,f,c,h,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;A&&A.z>=x;){if(A.x>=d&&A.x<=g&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Hr(o,u,l,f,c,h,A.x,A.y)&&Oe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Hr(o,u,l,f,c,h,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!hr(n,s)&&cf(n,e,e.next,s)&&la(n,s)&&la(s,n)&&(t.push(n.i,e.i,s.i),ca(e),ca(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function pm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mm(a,o)){let l=hf(a,o);a=_s(a,a.next),l=_s(l,l.next),oa(a,t,e,n,s,r,0),oa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(gm);for(let r=0;r<s.length;r++)e=xm(s[r],e);return e}function gm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function xm(i,t){let e=ym(i,t);if(!e)return t;let n=hf(e,i);return _s(n,n.next),_s(e,e.next)}function ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(hr(i,e))return e;do{if(hr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);la(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&vm(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function vm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function bm(i,t,e,n){let s=i;do s.z===0&&(s.z=eh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_m(s)}function _m(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function eh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Hr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&lf(i,t,e,n,s,r,a,o)}function Mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sm(i,t)&&(la(i,t)&&la(t,i)&&Tm(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||hr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function hr(i,t){return i.x===t.x&&i.y===t.y}function cf(i,t,e,n){let s=wo(Oe(i,t,e)),r=wo(Oe(i,t,n)),a=wo(Oe(e,n,i)),o=wo(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&_o(i,e,t)||r===0&&_o(i,n,t)||a===0&&_o(e,i,n)||o===0&&_o(e,t,n))}function _o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function Sm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function la(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Tm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hf(i,t){let e=nh(i.i,i.x,i.y),n=nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){let s=nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Cm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fd(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function uf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=uf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Lm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function _d(i,t){return i.distance-t.distance}function lh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lh(r[a],t,e,!0)}}function zh(i,t,e,n){let s=Gm(n);switch(e){case Ch:return i*t;case gl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case yl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case va:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case Tl:case El:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:case Ma:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(i){switch(i){case Pn:case Sh:return{byteLength:1,components:1};case xr:case Th:case Cn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case ii:case fl:case Hn:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var wd,hh,Md,Ts,Sd,mr,vi,fn,Yn,As,gr,ga,uh,dh,Td,Es,Ad,Ed,Cd,Rd,Id,Pd,Ld,Dd,fh,ph,Nd,Ud,Fd,Od,kd,Bd,zd,Hd,Gd,Ro,Io,Po,tr,Lo,Do,No,Uo,ul,Vd,Wd,qn,mh,gh,xh,yh,vh,bh,_h,wh,Ni,ts,xa,ya,Fo,di,Oo,ke,dl,Mh,An,Xd,Cs,Pn,Sh,Th,xr,fl,ii,Hn,Cn,pl,ml,Rs,Ah,Eh,Ch,Rh,si,pi,bi,gl,xl,es,yl,vl,va,ba,_a,wa,bl,_l,wl,Ml,Sl,Tl,Al,El,Cl,Ma,Rl,Il,Pl,Ll,Dl,Nl,Ul,Fl,Ol,kl,Bl,zl,Hl,Gl,Vl,Wl,Xl,Yl,ql,$l,Sa,Jl,Wr,ko,Eo,Kc,jc,Qc,th,Yd,Ta,qd,Ui,dn,gs,Xr,Te,Co,$d,Jd,Zd,Kd,Ih,jd,Qd,Ph,Lh,tf,Dh,Vn,er,Lp,Fu,nr,rf,mi,xn,Mc,qr,Hh,ct,On,Gh,F,Tc,Ou,Vh,Kt,Ac,ku,Bu,fe,Bs,Bo,kp,ir,Bp,Cc,En,Wh,be,zo,en,$r,Ho,hl,te,zs,Qn,zp,Hp,Vi,Za,Un,zu,Hu,Wn,sr,Gp,Gu,Hs,Ti,Ka,Nr,Vp,Wp,Vu,Wu,Xu,Yu,Xp,Gs,Rc,Ic,Pc,hn,vn,Yp,rr,af,ti,hs,zt,yn,gi,ei,Ai,Dc,Ei,Vs,Ws,qu,Nc,Uc,Fc,Oc,kc,Bc,Jr,bn,Ci,ni,ja,Xs,Ys,qs,Wi,Xi,us,Ur,Qa,to,ds,qp,Je,eo,$p,tn,xs,ys,Ue,Jp,Fr,Hc,Pi,Zp,Gn,Gc,$s,Fn,Or,hi,no,io,Ze,Vc,Kp,jp,Tn,Qp,xi,Ri,Wc,so,ro,ar,Xn,$u,fs,ao,Ju,oo,lo,co,Zu,Ku,ju,ho,uo,fo,Xc,po,Qu,mo,ee,Zr,Kr,Js,td,xo,ed,em,kr,Br,vs,ps,nm,yo,qi,nd,Go,Vo,Wo,Xo,id,zr,vo,Yc,sd,Yo,rd,ad,jr,Qr,$i,Li,ta,ea,yi,kn,or,qo,od,ld,qc,$c,Jc,Ji,na,$o,ia,lr,sa,ra,aa,Jo,cr,bs,Bn,ih,ms,ha,Em,nn,Di,ua,Kl,Im,Pm,Xe,Zo,Zi,da,Ko,jo,Ki,Qo,tl,el,nl,zn,ji,il,sl,rl,fa,Qi,al,ol,df,ll,ur,Zc,gd,xd,dr,So,To,ui,ws,Yi,yd,vd,Qe,sh,pa,rh,Ms,ma,ah,Ss,Ks,js,fr,cl,kh,Nm,Bh,Um,Fm,Om,km,Bm,zm,Hm,Ao,oh,Ne,Sv,bd,pr,Xh,ch,Yh=Os(()=>{wd=0,hh=1,Md=2,Ts=1,Sd=2,mr=3,vi=0,fn=1,Yn=2,As=0,gr=1,ga=2,uh=3,dh=4,Td=5,Es=100,Ad=101,Ed=102,Cd=103,Rd=104,Id=200,Pd=201,Ld=202,Dd=203,fh=204,ph=205,Nd=206,Ud=207,Fd=208,Od=209,kd=210,Bd=211,zd=212,Hd=213,Gd=214,Ro=0,Io=1,Po=2,tr=3,Lo=4,Do=5,No=6,Uo=7,ul=0,Vd=1,Wd=2,qn=0,mh=1,gh=2,xh=3,yh=4,vh=5,bh=6,_h=7,wh=300,Ni=301,ts=302,xa=303,ya=304,Fo=1e3,di=1001,Oo=1002,ke=1003,dl=1004,Mh=1005,An=1006,Xd=1007,Cs=1008,Pn=1009,Sh=1010,Th=1011,xr=1012,fl=1013,ii=1014,Hn=1015,Cn=1016,pl=1017,ml=1018,Rs=1020,Ah=35902,Eh=35899,Ch=1021,Rh=1022,si=1023,pi=1026,bi=1027,gl=1028,xl=1029,es=1030,yl=1031,vl=1033,va=33776,ba=33777,_a=33778,wa=33779,bl=35840,_l=35841,wl=35842,Ml=35843,Sl=36196,Tl=37492,Al=37496,El=37488,Cl=37489,Ma=37490,Rl=37491,Il=37808,Pl=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,kl=37816,Bl=37817,zl=37818,Hl=37819,Gl=37820,Vl=37821,Wl=36492,Xl=36494,Yl=36495,ql=36283,$l=36284,Sa=36285,Jl=36286,Wr=2300,ko=2301,Eo=2302,Kc=2303,jc=2400,Qc=2401,th=2402,Yd=3200,Ta=0,qd=1,Ui="",dn="srgb",gs="srgb-linear",Xr="linear",Te="srgb",Co=7680,$d=519,Jd=512,Zd=513,Kd=514,Ih=515,jd=516,Qd=517,Ph=518,Lh=519,tf=35044,Dh="300 es",Vn=2e3,er=2001;Lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lp.Float16Array=Float16Array);Fu={},nr=null;rf={[Ro]:Ro,[Po]:No,[Lo]:Lo,[tr]:Do,[Io]:Io,[No]:Po,[Uo]:Uo,[Do]:tr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mc=Math.PI/180,qr=180/Math.PI;Hh=class Hh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hh.prototype.isVector2=!0;ct=Hh,On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(f!==g||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*g;m<0&&(h=-h,d=-d,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);x=Math.sin(x*v)/A,o=Math.sin(o*v)/A,l=l*x+h*o,c=c*x+d*o,u=u*x+p*o,f=f*x+g*o}else{l=l*x+h*o,c=c*x+d*o,u=u*x+p*o,f=f*x+g*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;F=Gh,Tc=new F,Ou=new On,Vh=class Vh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],g=s[0],m=s[3],x=s[6],v=s[1],A=s[4],_=s[7],C=s[2],E=s[5],y=s[8];return r[0]=a*g+o*v+l*C,r[3]=a*m+o*A+l*E,r[6]=a*x+o*_+l*y,r[1]=c*g+u*v+f*C,r[4]=c*m+u*A+f*E,r[7]=c*x+u*_+f*y,r[2]=h*g+d*v+p*C,r[5]=h*m+d*A+p*E,r[8]=h*x+d*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(s*c-u*n)*g,t[2]=(o*n-s*a)*g,t[3]=h*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;Kt=Vh,Ac=new Kt,ku=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe=Op();Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=Yr("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ec(s[a].image)):r.push(Ec(s[a]))}else r=Ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Bp=0,Cc=new F,En=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=An,a=Cs,o=si,l=Pn,c=i.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=yr(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fo:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fo:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=wh;En.DEFAULT_ANISOTROPY=1;Wh=class Wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,_=(d+1)/2,C=(x+1)/2,E=(u+h)/4,y=(f+g)/4,M=(p+m)/4;return A>_&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=y/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=M/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=y/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;be=Wh,zo=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ho=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},hl=class hl{constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,g,m)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,g=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-g*c,e[9]=-o*l,e[2]=g-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,g=c*f;e[0]=h+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=g+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,g=c*f;e[0]=h-g*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=g-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,g=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+g,e[1]=l*f,e[5]=g*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*u,e[4]=g-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-g*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+g,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Hp)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Vi.crossVectors(n,Un),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Vi.crossVectors(n,Un)),Vi.normalize(),Za.crossVectors(Un,Vi),s[0]=Vi.x,s[4]=Za.x,s[8]=Un.x,s[1]=Vi.y,s[5]=Za.y,s[9]=Un.y,s[2]=Vi.z,s[6]=Za.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],v=n[3],A=n[7],_=n[11],C=n[15],E=s[0],y=s[4],M=s[8],N=s[12],P=s[1],S=s[5],R=s[9],L=s[13],z=s[2],H=s[6],D=s[10],U=s[14],Y=s[3],X=s[7],j=s[11],at=s[15];return r[0]=a*E+o*P+l*z+c*Y,r[4]=a*y+o*S+l*H+c*X,r[8]=a*M+o*R+l*D+c*j,r[12]=a*N+o*L+l*U+c*at,r[1]=u*E+f*P+h*z+d*Y,r[5]=u*y+f*S+h*H+d*X,r[9]=u*M+f*R+h*D+d*j,r[13]=u*N+f*L+h*U+d*at,r[2]=p*E+g*P+m*z+x*Y,r[6]=p*y+g*S+m*H+x*X,r[10]=p*M+g*R+m*D+x*j,r[14]=p*N+g*L+m*U+x*at,r[3]=v*E+A*P+_*z+C*Y,r[7]=v*y+A*S+_*H+C*X,r[11]=v*M+A*R+_*D+C*j,r[15]=v*N+A*L+_*U+C*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],g=t[7],m=t[11],x=t[15],v=l*d-c*h,A=o*d-c*f,_=o*h-l*f,C=a*d-c*u,E=a*h-l*u,y=a*f-o*u;return e*(g*v-m*A+x*_)-n*(p*v-m*C+x*E)+s*(p*A-g*C+x*y)-r*(p*_-g*E+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],g=t[13],m=t[14],x=t[15],v=e*o-n*a,A=e*l-s*a,_=e*c-r*a,C=n*l-s*o,E=n*c-r*o,y=s*c-r*l,M=u*g-f*p,N=u*m-h*p,P=u*x-d*p,S=f*m-h*g,R=f*x-d*g,L=h*x-d*m,z=v*L-A*R+_*S+C*P-E*N+y*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*L-l*R+c*S)*H,t[1]=(s*R-n*L-r*S)*H,t[2]=(g*y-m*E+x*C)*H,t[3]=(h*E-f*y-d*C)*H,t[4]=(l*P-a*L-c*N)*H,t[5]=(e*L-s*P+r*N)*H,t[6]=(m*_-p*y-x*A)*H,t[7]=(u*y-h*_+d*A)*H,t[8]=(a*R-o*P+c*M)*H,t[9]=(n*P-e*R-r*M)*H,t[10]=(p*E-g*_+x*v)*H,t[11]=(f*_-u*E-d*v)*H,t[12]=(o*N-a*S-l*M)*H,t[13]=(e*S-n*N+s*M)*H,t[14]=(g*A-p*C-m*v)*H,t[15]=(u*C-f*A+h*v)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,g=a*u,m=a*f,x=o*f,v=l*c,A=l*u,_=l*f,C=n.x,E=n.y,y=n.z;return s[0]=(1-(g+x))*C,s[1]=(d+_)*C,s[2]=(p-A)*C,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(h+x))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(p+A)*y,s[9]=(m-v)*y,s[10]=(1-(h+g))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,u=1/o,f=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===er)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Vn)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===er)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hl.prototype.isMatrix4=!0;te=hl,zs=new F,Qn=new te,zp=new F(0,0,0),Hp=new F(1,1,1),Vi=new F,Za=new F,Un=new F,zu=new te,Hu=new On,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Gu=new F,Hs=new On,Ti=new te,Ka=new F,Nr=new F,Vp=new F,Wp=new On,Vu=new F(1,0,0),Wu=new F(0,1,0),Xu=new F(0,0,1),Yu={type:"added"},Xp={type:"removed"},Gs={type:"childadded",child:null},Rc={type:"childremoved",child:null},Ic=!0,Pc=!0,hn=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Wn,n=new On,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Kt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Pc,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Nr,Ka,this.up):Ti.lookAt(Ka,Nr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc=t}};hn.DEFAULT_UP=new F(0,1,0);vn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},hs={h:0,s:0,l:0};zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Np(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Lc(a,r,t+1/3),this.g=Lc(a,r,t),this.b=Lc(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return fe.workingToColorSpace(yn.copy(this),t),Math.round(ce(yn.r*255,0,255))*65536+Math.round(ce(yn.g*255,0,255))*256+Math.round(ce(yn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=dn){fe.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(hs),ti.s===0&&(ti.h=hs.h),hs.s===0&&(hs.h=ti.h);let n=Sc(ti.h,hs.h,e),s=Sc(ti.s,hs.s,e),r=Sc(ti.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new zt;zt.NAMES=af;gi=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new F,Ai=new F,Dc=new F,Ei=new F,Vs=new F,Ws=new F,qu=new F,Nc=new F,Uc=new F,Fc=new F,Oc=new be,kc=new be,Bc=new be,Jr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ai.subVectors(n,e),Dc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ai),l=ei.dot(Dc),c=Ai.dot(Ai),u=Ai.dot(Dc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oc.setScalar(0),kc.setScalar(0),Bc.setScalar(0),Oc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ai.subVectors(t,e),ei.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ei.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Ws.subVectors(r,n),Nc.subVectors(t,n);let l=Vs.dot(Nc),c=Ws.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,s);let u=Vs.dot(Uc),f=Ws.dot(Uc);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Vs,a);Fc.subVectors(t,r);let d=Vs.dot(Fc),p=Ws.dot(Fc);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ws,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return qu.subVectors(r,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(qu,o);let x=1/(m+g+h);return a=g*x,o=h*x,e.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ur),Qa.subVectors(this.max,Ur),Xs.subVectors(t.a,Ur),Ys.subVectors(t.b,Ur),qs.subVectors(t.c,Ur),!zc(qp,Xs,Ys,qs,Qa)))return!1;Wi.subVectors(Ys,Xs),Xi.subVectors(qs,Ys),us.subVectors(Xs,qs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return zc(e,Xs,Ys,qs,Qa)?(to.crossVectors(Wi,Xi),e=[to.x,to.y,to.z],zc(e,Xs,Ys,qs,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new F,new F,new F,new F,new F,new F,new F,new F],ni=new F,ja=new bn,Xs=new F,Ys=new F,qs=new F,Wi=new F,Xi=new F,us=new F,Ur=new F,Qa=new F,to=new F,ds=new F,qp=[1,0,0,0,1,0,0,0,1];Je=new F,eo=new ct,$p=0,tn=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.array)}},xs=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ys=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Ue=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=new bn,Fr=new F,Hc=new F,Pi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Hc)),this.expandByPoint(Fr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zp=0,Gn=new te,Gc=new hn,$s=new F,Fn=new bn,Or=new bn,hi=new F,no=new F,io=new F,Ze=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?ys:xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,Fn.min),io.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(Fn.min,Or.min),io.addVectors(Fn.max,Or.max),Fn.expandByPoint(no),Fn.expandByPoint(io)):(Fn.expandByPoint(Or.min),Fn.expandByPoint(Or.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)hi.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),hi.add($s)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let u=new F,f=new F,h=new F,d=new ct,p=new ct,g=new ct,m=new F,x=new F;function v(N,P,S){c[N]=c[P]=c[S]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,S),f.sub(u),h.sub(u),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(R),o[N].add(m),o[P].add(m),o[S].add(m),l[N].add(x),l[P].add(x),l[S].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,P=A.length;N<P;++N){let S=A[N],R=S.start,L=S.count;for(let z=R,H=Math.min(t.count,R+L);z<H;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new F,C=new F,E=new F,y=new F;function M(N){E.fromBufferAttribute(s,N),y.copy(E);let P=o[N];_.copy(P),_.sub(E.multiplyScalar(E.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),C.crossVectors(y,P);let R=C.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,R)}for(let N=0,P=n.count;N<P;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*u;for(let x=0;x<u;x++)h[p++]=c[d++]}return new tn(h,u,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vc=new F,Kp=new F,jp=new Kt,Tn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jp.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,xi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=gr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ri=new F,Wc=new F,so=new F,ro=new F,ar=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wc.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let g=1/u;f*=g,h*=g,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wc).addScaledVector(so,h),d}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,x=n.x-a.x,v=n.y-a.y,A=n.z-a.z,_=Math.abs(l),C=Math.abs(c),E=Math.abs(u),y,M,N,P,S,R,L,z,H,D,U,Y;if(_>=C&&_>=E?(N=l,R=f,H=p,Y=x,l>=0?(y=c,M=u,P=h,S=d,L=g,z=m,D=v,U=A):(y=u,M=c,P=d,S=h,L=m,z=g,D=A,U=v)):C>=E?(N=c,R=h,H=g,Y=v,c>=0?(y=u,M=l,P=d,S=f,L=m,z=p,D=A,U=x):(y=l,M=u,P=f,S=d,L=p,z=m,D=x,U=A)):(N=u,R=d,H=m,Y=A,u>=0?(y=l,M=c,P=f,S=h,L=p,z=g,D=x,U=v):(y=c,M=l,P=h,S=f,L=g,z=p,D=v,U=x)),N===0)return null;let X=y/N,j=M/N,at=1/N,_t=P-X*R,$t=S-j*R,J=L-X*H,wt=z-j*H,It=D-X*Y,Gt=U-j*Y,Mt=It*wt-Gt*J,Vt=_t*Gt-$t*It,Le=J*$t-wt*_t;if(s){if(Mt<0||Vt<0||Le<0)return null}else if((Mt<0||Vt<0||Le<0)&&(Mt>0||Vt>0||Le>0))return null;let Wt=Mt+Vt+Le;if(Wt===0)return null;let re=at*(Mt*R+Vt*H+Le*Y);return(Wt>0?re<0:re>0)?null:this.at(re/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new te,fs=new ar,ao=new Pi,Ju=new F,oo=new F,lo=new F,co=new F,Zu=new F,Ku=new F,ju=new F,ho=new ct,uo=new ct,fo=new ct,Xc=new be,po=new be,Qu=new F,mo=new F,ee=class extends hn{constructor(t=new Ze,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Xc.fromBufferAttribute(a[c],e),o?po.addScaledVector(Xc,f):po.addScaledVector(Xc.sub(n),f))}n.add(po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(ao.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ao,Ju)===null||fs.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),fs.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],x=a[m.materialIndex],v=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=A;_<C;_+=3){let E=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);s=go(this,x,t,n,c,u,f,E,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=o.getX(m),A=o.getX(m+1),_=o.getX(m+2);s=go(this,a,t,n,c,u,f,v,A,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],x=a[m.materialIndex],v=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=A;_<C;_+=3){let E=_,y=_+1,M=_+2;s=go(this,x,t,n,c,u,f,E,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=m,A=m+1,_=m+2;s=go(this,a,t,n,c,u,f,v,A,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Zr=class extends En{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,u=ke,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kr=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new te,td=new te,xo=[],ed=new bn,em=new te,kr=new ee,Br=new Pi,vs=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),ed.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Br.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),td.multiplyMatrices(n,Js),kr.matrixWorld=td,kr.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,gl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new Pi,nm=new ct(.5,.5),yo=new F,qi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],A=r[13],_=r[14],C=r[15];if(s[0].setComponents(c-a,d-u,x-p,C-v).normalize(),s[1].setComponents(c+a,d+u,x+p,C+v).normalize(),s[2].setComponents(c+o,d+f,x+g,C+A).normalize(),s[3].setComponents(c-o,d-f,x-g,C-A).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,d-h,x-m,C-_).normalize();else if(s[4].setComponents(c-l,d-h,x-m,C-_).normalize(),e===Vn)s[5].setComponents(c+l,d+h,x+m,C+_).normalize();else if(e===er)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=nm.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new te,Go=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Vo=class extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wo=new F,Xo=new F,id=new te,zr=new ar,vo=new Pi,Yc=new F,sd=new F,Yo=class extends hn{constructor(t=new Ze,e=new Vo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new Ue(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;id.copy(s).invert(),zr.copy(t.ray).applyMatrix4(id);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let x=u.getX(g),v=u.getX(g+1),A=bo(this,t,zr,l,x,v,g);A&&e.push(A)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(d),x=bo(this,t,zr,l,g,m,p-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let x=bo(this,t,zr,l,g,g+1,g);x&&e.push(x)}if(this.isLineLoop){let g=bo(this,t,zr,l,p-1,d,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};rd=new F,ad=new F,jr=class extends Yo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rd.fromBufferAttribute(e,s),ad.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rd.distanceTo(ad);t.setAttribute("lineDistance",new Ue(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qr=class extends En{constructor(t=[],e=Ni,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends En{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Li=class extends En{constructor(t,e,n=ii,s,r,a,o=ke,l=ke,c,u=pi,f=1){if(u!==pi&&u!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Li{constructor(t,e=ii,n=Ni,s,r,a=ke,o=ke,l,c=pi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yi=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(f,2));function p(g,m,x,v,A,_,C,E,y,M,N){let P=_/y,S=C/M,R=_/2,L=C/2,z=E/2,H=y+1,D=M+1,U=0,Y=0,X=new F;for(let j=0;j<D;j++){let at=j*S-L;for(let _t=0;_t<H;_t++){let $t=_t*P-R;X[g]=$t*v,X[m]=at*A,X[x]=z,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[x]=E>0?1:-1,u.push(X.x,X.y,X.z),f.push(_t/y),f.push(1-j/M),U+=1}}for(let j=0;j<M;j++)for(let at=0;at<y;at++){let _t=h+at+H*j,$t=h+at+H*(j+1),J=h+(at+1)+H*(j+1),wt=h+(at+1)+H*j;l.push(_t,$t,wt),l.push($t,J,wt),Y+=6}o.addGroup(d,Y,N),d+=Y,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qo=class extends or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};od=new F,ld=new F,qc=new Fh,$c=new Fh,Jc=new Fh,Ji=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),c=ld);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=od),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),qc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,g,m),$c.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,g,m),Jc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),$c.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Jc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(qc.calc(l),$c.calc(l),Jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};na=class extends kn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends kn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends kn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends kn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends kn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends kn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(cd(o,l.x,c.x,u.x,f.x),cd(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:Ji,CubicBezierCurve:na,CubicBezierCurve3:$o,EllipseCurve:or,LineCurve:ia,LineCurve3:lr,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),cr=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bs=class extends cr{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bn=class extends bs{constructor(t){super(t),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bs().fromJSON(s))}return this}};ih=class{static triangulate(t,e,n=2){return hm(t,e,n)}},ms=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ud(t),dd(n,t);let a=t.length;e.forEach(ud);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dd(n,e[l]);let o=ih.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};ha=class i extends Ze{constructor(t=new Bn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Em,A,_=!1,C,E,y,M;if(x){A=x.getSpacedPoints(u),_=!0,h=!1;let et=x.isCatmullRomCurve3?x.closed:!1;C=x.computeFrenetFrames(u,et),E=new F,y=new F,M=new F}h||(m=0,d=0,p=0,g=0);let N=o.extractPoints(c),P=N.shape,S=N.holes;!ms.isClockWise(P)&&(P=P.reverse());for(let et=0,ft=S.length;et<ft;et++){let lt=S[et];ms.isClockWise(lt)&&(S[et]=lt.reverse())}function L(et){let lt=10000000000000001e-36,Rt=et[0];for(let yt=1;yt<=et.length;yt++){let Qt=yt%et.length,Bt=et[Qt],ae=Bt.x-Rt.x,ue=Bt.y-Rt.y,xe=ae*ae+ue*ue,B=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Rt.x),Math.abs(Rt.y)),qe=lt*B*B;if(xe<=qe){et.splice(Qt,1),yt--;continue}Rt=Bt}}L(P),S.forEach(L);let z=S.length,H=P;for(let et=0;et<z;et++){let ft=S[et];P=P.concat(ft)}function D(et,ft,lt){return ft||Yt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ft,lt)}let U=P.length;function Y(et,ft,lt){let Rt,yt,Qt,Bt=et.x-ft.x,ae=et.y-ft.y,ue=lt.x-et.x,xe=lt.y-et.y,B=Bt*Bt+ae*ae,qe=Bt*xe-ae*ue;if(Math.abs(qe)>Number.EPSILON){let oe=Math.sqrt(B),Ee=Math.sqrt(ue*ue+xe*xe),ht=ft.x-ae/oe,Ge=ft.y+Bt/oe,Xt=lt.x-xe/Ee,jt=lt.y+ue/Ee,I=((Xt-ht)*xe-(jt-Ge)*ue)/(Bt*xe-ae*ue);Rt=ht+Bt*I-et.x,yt=Ge+ae*I-et.y;let w=Rt*Rt+yt*yt;if(w<=2)return new ct(Rt,yt);Qt=Math.sqrt(w/2)}else{let oe=!1;Bt>Number.EPSILON?ue>Number.EPSILON&&(oe=!0):Bt<-Number.EPSILON?ue<-Number.EPSILON&&(oe=!0):Math.sign(ae)===Math.sign(xe)&&(oe=!0),oe?(Rt=-ae,yt=Bt,Qt=Math.sqrt(B)):(Rt=Bt,yt=ae,Qt=Math.sqrt(B/2))}return new ct(Rt/Qt,yt/Qt)}let X=[];for(let et=0,ft=H.length,lt=ft-1,Rt=et+1;et<ft;et++,lt++,Rt++)lt===ft&&(lt=0),Rt===ft&&(Rt=0),X[et]=Y(H[et],H[lt],H[Rt]);let j=[],at,_t=X.concat();for(let et=0,ft=z;et<ft;et++){let lt=S[et];at=[];for(let Rt=0,yt=lt.length,Qt=yt-1,Bt=Rt+1;Rt<yt;Rt++,Qt++,Bt++)Qt===yt&&(Qt=0),Bt===yt&&(Bt=0),at[Rt]=Y(lt[Rt],lt[Qt],lt[Bt]);j.push(at),_t=_t.concat(at)}let $t;if(m===0)$t=ms.triangulateShape(H,S);else{let et=[],ft=[];for(let lt=0;lt<m;lt++){let Rt=lt/m,yt=d*Math.cos(Rt*Math.PI/2),Qt=p*Math.sin(Rt*Math.PI/2)+g;for(let Bt=0,ae=H.length;Bt<ae;Bt++){let ue=D(H[Bt],X[Bt],Qt);Vt(ue.x,ue.y,-yt),Rt===0&&et.push(ue)}for(let Bt=0,ae=z;Bt<ae;Bt++){let ue=S[Bt];at=j[Bt];let xe=[];for(let B=0,qe=ue.length;B<qe;B++){let oe=D(ue[B],at[B],Qt);Vt(oe.x,oe.y,-yt),Rt===0&&xe.push(oe)}Rt===0&&ft.push(xe)}}$t=ms.triangulateShape(et,ft)}let J=$t.length,wt=p+g;for(let et=0;et<U;et++){let ft=h?D(P[et],_t[et],wt):P[et];_?(y.copy(C.normals[0]).multiplyScalar(ft.x),E.copy(C.binormals[0]).multiplyScalar(ft.y),M.copy(A[0]).add(y).add(E),Vt(M.x,M.y,M.z)):Vt(ft.x,ft.y,0)}for(let et=1;et<=u;et++)for(let ft=0;ft<U;ft++){let lt=h?D(P[ft],_t[ft],wt):P[ft];_?(y.copy(C.normals[et]).multiplyScalar(lt.x),E.copy(C.binormals[et]).multiplyScalar(lt.y),M.copy(A[et]).add(y).add(E),Vt(M.x,M.y,M.z)):Vt(lt.x,lt.y,f/u*et)}for(let et=m-1;et>=0;et--){let ft=et/m,lt=d*Math.cos(ft*Math.PI/2),Rt=p*Math.sin(ft*Math.PI/2)+g;for(let yt=0,Qt=H.length;yt<Qt;yt++){let Bt=D(H[yt],X[yt],Rt);Vt(Bt.x,Bt.y,f+lt)}for(let yt=0,Qt=S.length;yt<Qt;yt++){let Bt=S[yt];at=j[yt];for(let ae=0,ue=Bt.length;ae<ue;ae++){let xe=D(Bt[ae],at[ae],Rt);_?Vt(xe.x,xe.y+A[u-1].y,A[u-1].x+lt):Vt(xe.x,xe.y,f+lt)}}}It(),Gt();function It(){let et=s.length/3;if(h){let ft=0,lt=U*ft;for(let Rt=0;Rt<J;Rt++){let yt=$t[Rt];Le(yt[2]+lt,yt[1]+lt,yt[0]+lt)}ft=u+m*2,lt=U*ft;for(let Rt=0;Rt<J;Rt++){let yt=$t[Rt];Le(yt[0]+lt,yt[1]+lt,yt[2]+lt)}}else{for(let ft=0;ft<J;ft++){let lt=$t[ft];Le(lt[2],lt[1],lt[0])}for(let ft=0;ft<J;ft++){let lt=$t[ft];Le(lt[0]+U*u,lt[1]+U*u,lt[2]+U*u)}}n.addGroup(et,s.length/3-et,0)}function Gt(){let et=s.length/3,ft=0;Mt(H,ft),ft+=H.length;for(let lt=0,Rt=S.length;lt<Rt;lt++){let yt=S[lt];Mt(yt,ft),ft+=yt.length}n.addGroup(et,s.length/3-et,1)}function Mt(et,ft){let lt=et.length;for(;--lt>=0;){let Rt=lt,yt=lt-1;yt<0&&(yt=et.length-1);for(let Qt=0,Bt=u+m*2;Qt<Bt;Qt++){let ae=U*Qt,ue=U*(Qt+1),xe=ft+Rt+ae,B=ft+yt+ae,qe=ft+yt+ue,oe=ft+Rt+ue;Wt(xe,B,qe,oe)}}}function Vt(et,ft,lt){l.push(et),l.push(ft),l.push(lt)}function Le(et,ft,lt){re(et),re(ft),re(lt);let Rt=s.length/3,yt=v.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);me(yt[0]),me(yt[1]),me(yt[2])}function Wt(et,ft,lt,Rt){re(et),re(ft),re(Rt),re(ft),re(lt),re(Rt);let yt=s.length/3,Qt=v.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);me(Qt[0]),me(Qt[1]),me(Qt[3]),me(Qt[1]),me(Qt[2]),me(Qt[3])}function re(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function me(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jo[s.type]().fromJSON(s)),new i(n,t.options)}},Em={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-f),new ct(h,1-p),new ct(g,1-x)]:[new ct(o,1-l),new ct(u,1-f),new ct(d,1-p),new ct(m,1-x)]}};nn=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],g=[],m=[];for(let x=0;x<u;x++){let v=x*h-a;for(let A=0;A<c;A++){let _=A*f-r;p.push(_,-v,0),g.push(0,0,1),m.push(A/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let A=v+c*x,_=v+c*(x+1),C=v+1+c*(x+1),E=v+1+c*x;d.push(A,_,E),d.push(_,C,E)}this.setIndex(d),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(g,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Di=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,h=new F,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let v=[],A=x/n,_=a+A*o,C=t*Math.cos(_),E=Math.sqrt(t*t-C*C),y=0;x===0&&a===0?y=.5/e:x===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let N=M/e,P=s+N*r;f.x=-E*Math.cos(P),f.y=C,f.z=E*Math.sin(P),p.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),m.push(N+y,1-A),v.push(c++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let A=u[x][v+1],_=u[x][v],C=u[x+1][v],E=u[x+1][v+1];(x!==0||a>0)&&d.push(A,_,E),(x!==n-1||l<Math.PI)&&d.push(_,C,E)}this.setIndex(d),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(g,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ua=class i extends Ze{constructor(t=new ra(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ct,u=new F,f=[],h=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2));function g(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),v(),x()}function m(A){u=t.getPointAt(A/e,u);let _=a.normals[A],C=a.binormals[A];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,M=Math.sin(y),N=-Math.cos(y);l.x=N*_.x+M*C.x,l.y=N*_.y+M*C.y,l.z=N*_.z+M*C.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let A=1;A<=e;A++)for(let _=1;_<=s;_++){let C=(s+1)*(A-1)+(_-1),E=(s+1)*A+(_-1),y=(s+1)*A+_,M=(s+1)*(A-1)+_;p.push(C,E,M),p.push(E,y,M)}}function v(){for(let A=0;A<=e;A++)for(let _=0;_<=s;_++)c.x=A/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Kl={clone:Is,merge:_n},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zo=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zi=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=t,o=2*e-n;break;case th:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=t,l=2*n-e;break;case th:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,m=g*p,x=-h*m+2*h*g-h*p,v=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,A=(-1-d)*m+(1.5+d)*g+.5*p,_=d*m-d*g;for(let C=0;C!==o;++C)r[C]=x*a[u+C]+v*a[c+C]+A*a[l+C]+_*a[f+C];return r}},tl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},el=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=d*h+p*2,v=f[x],A=f[x+1],_=t*h+p*2,C=u[_],E=u[_+1],y=Dm(n,e,v,C,s);r[p]=uf(y,g,A,E,m)}return r}};zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case Kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let g=e[f+p];if(g!==e[h+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ko;ji=class extends zn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Wr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;il=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";sl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";rl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;Qi=class extends zn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Wr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;al=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="vector";ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new ol,ll=class{constructor(t){this.manager=t!==void 0?t:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";ur=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zc=new te,gd=new F,xd=new F,dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},So=new F,To=new On,ui=new F,ws=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,To,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,To,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(So,To,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,To,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new F,yd=new ct,vd=new ct,Qe=class extends ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,yd,vd),e.subVectors(vd,yd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sh=class extends dr{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=qr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},pa=class extends ur{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},rh=class extends dr{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ma=class extends ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends dr{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ks=-90,js=1,fr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Ks,js,t,e);r.layers=this.layers,this.add(r);let a=new Qe(Ks,js,t,e);a.layers=this.layers,this.add(a);let o=new Qe(Ks,js,t,e);o.layers=this.layers,this.add(o);let l=new Qe(Ks,js,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Ks,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},kh="\\[\\]\\.:\\/",Nm=new RegExp("["+kh+"]","g"),Bh="[^"+kh+"]",Um="[^"+kh.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Om=/(WCOD+)?/.source.replace("WCOD",Um),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),zm=new RegExp("^"+Fm+Om+km+Bm+"$"),Hm=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],oh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(t){let e=zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(e.objectIndex)||Ao.includes(s)||Ao.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=oh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Sv=new Float32Array(1),bd=new te,pr=class{constructor(t,e,n=0,s=1/0){this.ray=new ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(t,e=!0,n=[]){return lh(t,this,n,e),n.sort(_d),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lh(t[s],this,n,e);return n.sort(_d),n}};Xh=class Xh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xh.prototype.isMatrix2=!0;ch=Xh;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Nf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wm(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let g=h[d],m=h[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function ec(i,t,e){return new Ca(i,{minFilter:Cs,generateMipmaps:t,type:Cn,colorSpace:gs,depthBuffer:e})}function _r(i,t,e){return new Xe({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:fn,blending:As,depthTest:!1,depthWrite:!1})}function ff(i){return _r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pf(i){return _r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ax(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Cx(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function g(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let y=E.mapping;(y===Ni||y===ts||y===xa||y===ya)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(C):E=t.get(E)}return E}function m(C){let E=C.background,y=d.get(C);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(C,y));let M=C.backgroundBlurriness;if(y.texture!==E||y.version!==E.pmremVersion||y.blurriness!==M){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Jh(i)),y.renderTarget=p.fromTexture(E,M,y.renderTarget),y.texture!==E&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),E.addEventListener("dispose",y.onTextureDispose),y.texture=E),y.version=E.pmremVersion,y.blurriness=M}return y.renderTarget.texture}function x(C){let E=!1,y=g(C);y===null?A(a,o):y&&y.isColor&&(A(y,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,E){let y=g(E);y&&y.isCubeTexture?(c===void 0&&(c=new ee(new yi(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Is(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=fe.getTransfer(y.colorSpace)!==Te,(u!==y||f!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ee(new nn(2,2),new Xe({name:"BackgroundMaterial",uniforms:Is(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=fe.getTransfer(y.colorSpace)!==Te,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,E){C.getRGB(jl,Oh(i)),e.buffers.color.setClear(jl.r,jl.g,jl.b,E,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:x,addToRenderList:v,dispose:_}}function Rx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(S,R,L,z,H){let D=!1,U=f(S,z,L,R);r!==U&&(r=U,c(r.object)),D=d(S,z,L,H),D&&p(S,z,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(S,R,L,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,R,L,z){let H=z.wireframe===!0,D=n[R.id];D===void 0&&(D={},n[R.id]=D);let U=S.isInstancedMesh===!0?S.id:0,Y=D[U];Y===void 0&&(Y={},D[U]=Y);let X=Y[L.id];X===void 0&&(X={},Y[L.id]=X);let j=X[H];return j===void 0&&(j=h(l()),X[H]=j),j}function h(S){let R=[],L=[],z=[];for(let H=0;H<e;H++)R[H]=0,L[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:z,object:S,attributes:{},index:null}}function d(S,R,L,z){let H=r.attributes,D=R.attributes,U=0,Y=L.getAttributes();for(let X in Y)if(Y[X].location>=0){let at=H[X],_t=D[X];if(_t===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),at===void 0||at.attribute!==_t||_t&&at.data!==_t.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function p(S,R,L,z){let H={},D=R.attributes,U=0,Y=L.getAttributes();for(let X in Y)if(Y[X].location>=0){let at=D[X];at===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));let _t={};_t.attribute=at,at&&at.data&&(_t.data=at.data),H[X]=_t,U++}r.attributes=H,r.attributesNum=U,r.index=z}function g(){let S=r.newAttributes;for(let R=0,L=S.length;R<L;R++)S[R]=0}function m(S){x(S,0)}function x(S,R){let L=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;L[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),H[S]!==R&&(i.vertexAttribDivisor(S,R),H[S]=R)}function v(){let S=r.newAttributes,R=r.enabledAttributes;for(let L=0,z=R.length;L<z;L++)R[L]!==S[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function A(S,R,L,z,H,D,U){U===!0?i.vertexAttribIPointer(S,R,L,H,D):i.vertexAttribPointer(S,R,L,z,H,D)}function _(S,R,L,z){g();let H=z.attributes,D=L.getAttributes(),U=R.defaultAttributeValues;for(let Y in D){let X=D[Y];if(X.location>=0){let j=H[Y];if(j===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let at=j.normalized,_t=j.itemSize,$t=t.get(j);if($t===void 0)continue;let J=$t.buffer,wt=$t.type,It=$t.bytesPerElement,Gt=wt===i.INT||wt===i.UNSIGNED_INT||j.gpuType===fl;if(j.isInterleavedBufferAttribute){let Mt=j.data,Vt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Le=j.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Wt=0;Wt<X.locationSize;Wt++)x(X.location+Wt,Mt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)m(X.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Wt=0;Wt<X.locationSize;Wt++)A(X.location+Wt,_t/X.locationSize,wt,at,Vt*It,(Le+_t/X.locationSize*Wt)*It,Gt)}else{if(j.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)x(X.location+Mt,j.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Mt=0;Mt<X.locationSize;Mt++)A(X.location+Mt,_t/X.locationSize,wt,at,_t*It,_t/X.locationSize*Mt*It,Gt)}}else if(U!==void 0){let at=U[Y];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(X.location,at);break;case 3:i.vertexAttrib3fv(X.location,at);break;case 4:i.vertexAttrib4fv(X.location,at);break;default:i.vertexAttrib1fv(X.location,at)}}}}v()}function C(){N();for(let S in n){let R=n[S];for(let L in R){let z=R[L];for(let H in z){let D=z[H];for(let U in D)u(D[U].object),delete D[U];delete z[H]}}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let L in R){let z=R[L];for(let H in z){let D=z[H];for(let U in D)u(D[U].object),delete D[U];delete z[H]}}delete n[S.id]}function y(S){for(let R in n){let L=n[R];for(let z in L){let H=L[z];if(H[S.id]===void 0)continue;let D=H[S.id];for(let U in D)u(D[U].object),delete D[U];delete H[S.id]}}}function M(S){for(let R in n){let L=n[R],z=S.isInstancedMesh===!0?S.id:0,H=L[z];if(H!==void 0){for(let D in H){let U=H[D];for(let Y in U)u(U[Y].object),delete U[Y];delete H[D]}delete L[z],Object.keys(L).length===0&&delete n[R]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Ix(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Px(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==si&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Pn&&y!==Hn&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:_,maxSamples:C,samples:E}}function Lx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,A=v*4,_=x.clippingState||null;l.value=_,_=u(p,h,A,d);for(let C=0;C!==A;++C)_[C]=e[C];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let A=0,_=d;A!==g;++A,_+=4)a.copy(f[A]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function kx(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bx(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zx(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===xa||d===ya)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new Ca(p.height);return g.fromEquirectangularTexture(i,h),t.set(h,g),h.addEventListener("dispose",c),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===xa||d===ya,g=d===Ni||d===ts;if(p||g){let m=e.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new br(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new br(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===xa?h.mapping=Ni:d===ya&&(h.mapping=ts),h}function l(h){let d=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Gx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=g!==null?g.count:m.count-1,A=m.count>=65535?ys:xs,_=new A(Math.ceil(v/3)*6,1),C=_.array;if(g!==null){let y=g.array;x=g.version;for(let M=0,N=0;M<v;M+=3){let P=y[M+0],S=y[M+1],R=y[M+2];C[N++]=P,C[N++]=S,C[N++]=S,C[N++]=R,C[N++]=R,C[N++]=P}}else{x=m.version;for(let y=0,M=0;y<v;y+=3){let N=y+0,P=y+1,S=y+2;C[M++]=N,C[M++]=P,C[M++]=P,C[M++]=S,C[M++]=S,C[M++]=N}}_.version=x;let E=r.get(p);E&&t.remove(E),r.set(p,_)}function h(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Wx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let g=0;for(let m=0;m<d;m++)g+=h[m];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yx(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let N=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),g===!0&&(A=3);let _=o.attributes.position.count*A,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*C*4*f),y=new $r(E,_,C,f);y.type=Hn,y.needsUpdate=!0;let M=A*4;for(let P=0;P<f;P++){let S=m[P],R=x[P],L=v[P],z=_*C*4*P;for(let H=0;H<S.count;H++){let D=H*M;d===!0&&(s.fromBufferAttribute(S,H),E[z+D+0]=s.x,E[z+D+1]=s.y,E[z+D+2]=s.z,E[z+D+3]=0),p===!0&&(s.fromBufferAttribute(R,H),E[z+D+4]=s.x,E[z+D+5]=s.y,E[z+D+6]=s.z,E[z+D+7]=0),g===!0&&(s.fromBufferAttribute(L,H),E[z+D+8]=s.x,E[z+D+9]=s.y,E[z+D+10]=s.z,E[z+D+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:y,size:new ct(_,C)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}function Jx(i,t,e,n,s,r){let a=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ze;u.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let f=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ee(u,f),d=new ma(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,v=null,A=[],_=!1,C=performance.now();this.setSize=function(E,y){a.setSize(E,y),o!==null&&o.setSize(E,y),l!==null&&l.setSize(E,y);for(let M=0;M<A.length;M++){let N=A[M];N.setSize&&N.setSize(E,y)}},this.setEffects=function(E){A=E,_=A.length>0&&A[0].isRenderPass===!0;let y=a.width,M=a.height;A.length>0&&o===null&&(o=new en(y,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new en(y,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&A.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Li(y,M),r===!0&&(c.format=bi,c.type=Rs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<A.length;P++){let S=A[P];S.setSize&&S.setSize(y,M),N&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(c)}},this.begin=function(E,y){if(m||E.toneMapping===qn&&A.length===0)return!1;if(v=y,y!==null){let M=y.width,N=y.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return _===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=qn,!0},this.hasRenderPass=function(){return _},this.end=function(E){E.toneMapping=x,m=!0;let y=performance.now(),M=(y-C)/1e3;C=y;let N=a,P=o;for(let S=0;S<A.length;S++){let R=A[S];R.enabled!==!1&&(R.render(E,P,N,M),R.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(p!==E.outputColorSpace||g!==E.toneMapping){p=E.outputColorSpace,g=E.toneMapping,f.defines={},fe.getTransfer(p)===Te&&(f.defines.SRGB_TRANSFER="");let S=$x[g];S&&(f.defines[S]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(v),E.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),rn(e,n)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),rn(e,n)}}function ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),rn(e,n)}}function iy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function sc(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(Bf):r=kf,e.setTexture2D(t||r,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(zf):r=Vf,e.setTextureCube(t||r,s)}function py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hf,s)}function my(i){switch(i){case 5126:return Zx;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(i,t){i.uniform1fv(this.addr,t)}function xy(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function yy(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function vy(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function by(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _y(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wy(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function My(i,t){i.uniform1iv(this.addr,t)}function Sy(i,t){i.uniform2iv(this.addr,t)}function Ty(i,t){i.uniform3iv(this.addr,t)}function Ay(i,t){i.uniform4iv(this.addr,t)}function Ey(i,t){i.uniform1uiv(this.addr,t)}function Cy(i,t){i.uniform2uiv(this.addr,t)}function Ry(i,t){i.uniform3uiv(this.addr,t)}function Iy(i,t){i.uniform4uiv(this.addr,t)}function Py(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sc(Bf):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ly(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function Dy(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sc(zf):a=Vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ny(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hf,r[a])}function Uy(i){switch(i){case 5126:return gy;case 35664:return xy;case 35665:return yy;case 35666:return vy;case 35674:return by;case 35675:return _y;case 35676:return wy;case 5124:case 35670:return My;case 35667:case 35671:return Sy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Cy;case 36295:return Ry;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}function wf(i,t){i.seq.push(t),i.map[t.id]=t}function Fy(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),a=qh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wf(e,c===void 0?new Zh(o,i,t):new Kh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new jh(o),wf(e,f)),e=f}}}function Mf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function By(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function zy(i){fe._getMatrix(Sf,fe.workingColorSpace,i);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+By(i.getShaderSource(t),o)}else return r}function Hy(i,t){let e=zy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Vy(i,t){let e=Gy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Wy(){fe.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Yy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ea(i){return i!==""}function Af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Qh(i){return i.replace($y,Jy)}function Jy(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qh(e)}function Cf(i){return i.replace(Zy,Ky)}function Ky(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qy(i){return jy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function e1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function i1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n1[i.combine]||"ENVMAP_BLENDING_NONE"}function s1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=e1(e),f=i1(e),h=Xy(e),d=Yy(r),p=s.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(g=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?se.tonemapping_pars_fragment:"",e.toneMapping!==qn?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),Wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Qh(a),a=Af(a,e),a=Ef(a,e),o=Qh(o),o=Af(o,e),o=Ef(o,e),a=Cf(a),o=Cf(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+g+a,A=x+m+o,_=Mf(s,s.VERTEX_SHADER,v),C=Mf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,_),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(C)||"",z=S.trim(),H=R.trim(),D=L.trim(),U=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,C);else{let X=Tf(s,_,"vertex"),j=Tf(s,C,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+X+`
`+j)}else z!==""?qt("WebGLProgram: Program Info Log:",z):(H===""||D==="")&&(Y=!1);Y&&(P.diagnostics={runnable:U,programLog:z,vertexShader:{log:H,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(_),s.deleteShader(C),y=new vr(s,p),M=qy(s,p)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Oy)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=C,this}function a1(i){return i===es||i===Ma||i===Sa}function o1(i,t,e,n,s,r){let a=new sr,o=new tu,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,N,P,S,R){let L=P.fog,z=S.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||H,D),Y=h[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&qt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=j!==void 0?j.length:0,_t=0;z.morphAttributes.position!==void 0&&(_t=1),z.morphAttributes.normal!==void 0&&(_t=2),z.morphAttributes.color!==void 0&&(_t=3);let $t,J,wt,It;if(Y){let Tt=wi[Y];$t=Tt.vertexShader,J=Tt.fragmentShader}else{$t=y.vertexShader,J=y.fragmentShader;let Tt=o.getVertexShaderStage(y),ie=o.getFragmentShaderStage(y);o.update(y,Tt,ie),wt=Tt.id,It=ie.id}let Gt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Vt=S.isInstancedMesh===!0,Le=S.isBatchedMesh===!0,Wt=!!y.map,re=!!y.matcap,me=!!U,et=me&&U.isPMREMTexture===!0,ft=!!y.aoMap,lt=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,yt=!!y.normalMap,Qt=!!y.displacementMap,Bt=!!y.emissiveMap,ae=!!y.metalnessMap,ue=!!y.roughnessMap,xe=y.anisotropy>0,B=y.clearcoat>0,qe=y.diffuseRoughness>0,oe=y.dispersion>0,Ee=y.retroreflectivity>0,ht=y.iridescence>0,Ge=y.sheen>0,Xt=y.transmission>0,jt=xe&&!!y.anisotropyMap,I=B&&!!y.clearcoatMap,w=B&&!!y.clearcoatNormalMap,G=B&&!!y.clearcoatRoughnessMap,it=qe&&!!y.diffuseRoughnessMap,tt=ht&&!!y.iridescenceMap,ut=ht&&!!y.iridescenceThicknessMap,mt=Ge&&!!y.sheenColorMap,K=Ge&&!!y.sheenRoughnessMap,Q=!!y.specularMap,pt=!!y.specularColorMap,Pt=!!y.specularIntensityMap,O=Xt&&!!y.transmissionMap,Z=Xt&&!!y.thicknessMap,st=!!y.gradientMap,ot=!!y.alphaMap,vt=y.alphaTest>0,St=!!y.alphaHash,Jt=!!y.extensions,rt=qn;y.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let ne=et?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,kt={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:$t,fragmentShader:J,defines:y.defines,customVertexShaderID:wt,customFragmentShaderID:It,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Le,batchingColor:Le&&S._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&S.instanceColor!==null,instancingMorph:Vt&&S.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Wt,matcap:re,envMap:me,envMapMode:me&&U.mapping,envMapPMREM:et,envMapMaxLod:et?ne.length-1:null,envMapSize:et?ne[0].width:null,aoMap:ft,lightMap:lt,bumpMap:Rt,normalMap:yt,displacementMap:Qt,emissiveMap:Bt,normalMapObjectSpace:yt&&y.normalMapType===qd,normalMapTangentSpace:yt&&y.normalMapType===Ta,packedNormalMap:yt&&y.normalMapType===Ta&&a1(y.normalMap.format),metalnessMap:ae,roughnessMap:ue,anisotropy:xe,anisotropyMap:jt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:qe,diffuseRoughnessMap:it,dispersion:oe,retroreflection:Ee,iridescence:ht,iridescenceMap:tt,iridescenceThicknessMap:ut,sheen:Ge,sheenColorMap:mt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:pt,specularIntensityMap:Pt,transmission:Xt,transmissionMap:O,thicknessMap:Z,gradientMap:st,opaque:y.transparent===!1&&y.blending===gr&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:vt,alphaHash:St,combine:y.combine,mapUv:Wt&&d(y.map.channel),aoMapUv:ft&&d(y.aoMap.channel),lightMapUv:lt&&d(y.lightMap.channel),bumpMapUv:Rt&&d(y.bumpMap.channel),normalMapUv:yt&&d(y.normalMap.channel),displacementMapUv:Qt&&d(y.displacementMap.channel),emissiveMapUv:Bt&&d(y.emissiveMap.channel),metalnessMapUv:ae&&d(y.metalnessMap.channel),roughnessMapUv:ue&&d(y.roughnessMap.channel),anisotropyMapUv:jt&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:Q&&d(y.specularMap.channel),specularColorMapUv:pt&&d(y.specularColorMap.channel),specularIntensityMapUv:Pt&&d(y.specularIntensityMap.channel),transmissionMapUv:O&&d(y.transmissionMap.channel),thicknessMapUv:Z&&d(y.thicknessMap.channel),alphaMapUv:ot&&d(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(yt||xe),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!z.attributes.uv&&(Wt||ot),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&yt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Wt&&y.map.isVideoTexture===!0&&fe.getTransfer(y.map.colorSpace)===Te,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&fe.getTransfer(y.emissiveMap.colorSpace)===Te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yn,flipSided:y.side===fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Jt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&y.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function g(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)M.push(N),M.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(M,y),x(M,y)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=h[y.type],N;if(M){let P=wi[M];N=Kl.clone(P.uniforms)}else N=y.uniforms;return N}function A(y,M){let N=u.get(M);return N!==void 0?++N.usedTimes:(N=new s1(i,M,y,s),c.push(N),u.set(M,N)),N}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:A,releaseProgram:_,releaseShaderCache:C,programs:c,dispose:E}}function l1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function If(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,g,m,x){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:x},i[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=m,v.group=x),t++,v}function l(h,d,p,g,m,x,v){v.reversedDepth===!0&&(m=-m);let A=o(h,d,p,g,m,x);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(h,d,p,g,m,x){let v=o(h,d,p,g,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,d){e.length>1&&e.sort(h||c1),n.length>1&&n.sort(d||If),s.length>1&&s.sort(d||If)}function f(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function h1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pf,i.set(n,[a])):s>=r.length?(a=new Pf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function u1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new zt};break;case"SpotLight":e={position:new F,direction:new F,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function d1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function p1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m1(i){let t=new u1,e=d1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new te,a=new te;function o(c){let u=0,f=0,h=0,d=0,p=0,g=0,m=0,x=0,v=0,A=0,_=0,C=0,E=0,y=0,M=0,N=0;c.sort(p1);for(let S=0,R=c.length;S<R;S++){let L=c[S],z=L.color,H=L.intensity,D=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===es?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*H,f+=z.g*H,h+=z.b*H;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=U;let at=X.getViewportCount();for(let _t=0;_t<at;_t++)n.sunShadowMatrix[g+_t]=X.getMatrix(_t),n.sunShadowCascade[g+_t]=X._cascadeData[_t];g+=at,p++}n.sun[d]=Y,d++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=L.shadow.matrix,C++}n.directional[m]=Y,m++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(z).multiplyScalar(H),Y.distance=D,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[v]=Y;let X=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,X.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[v]=X.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=U,y++}v++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(z).multiplyScalar(H),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=Y,A++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let X=L.shadow,j=e.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=L.shadow.matrix,E++}n.point[x]=Y,x++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(H),Y.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[_]=Y,_++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==v||P.rectAreaLength!==A||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==C||P.numPointShadows!==E||P.numSpotShadows!==y||P.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,P.sunLength=d,P.directionalLength=m,P.pointLength=x,P.spotLength=v,P.rectAreaLength=A,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=C,P.numPointShadows=E,P.numSpotShadows=y,P.numSpotMaps=M,n.version=f1++)}function l(c,u){let f=0,h=0,d=0,p=0,g=0,m=0,x=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let _=c[v];if(_.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),h++}else if(_.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let C=n.rectArea[g];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(_.width*.5,0,0),C.halfHeight.set(0,_.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Lf(i){let t=new m1(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lf(i),t.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function _1(i,t,e){let n=new qi,s=new ct,r=new ct,a=new be,o=new Ko,l=new jo,c={},u=e.maxTextureSize,f={[vi]:fn,[fn]:vi,[Yn]:Yn},h=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:x1,fragmentShader:y1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ze;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ee(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let x=this.type;this.render=function(E,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Sd&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),R=i.state;R.setBlending(As),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=x!==this.type;L&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=E.length;z<H;z++){let D=E[z],U=D.shadow;if(U===void 0){qt("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Y=U.getFrameExtents();s.multiply(Y),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=X,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===mr){if(D.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new en(s.x,s.y,{format:es,type:Cn,minFilter:An,magFilter:An,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new Li(s.x,s.y,Hn),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=pi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ke,U.map.depthTexture.magFilter=ke}else D.isPointLight?(U.map=new Ca(s.x),U.map.depthTexture=new ta(s.x,ii)):(U.map=new en(s.x,s.y),U.map.depthTexture=new Li(s.x,s.y,ii)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=pi,this.type===Ts?(U.map.depthTexture.compareFunction=X?Ph:Ih,U.map.depthTexture.minFilter=An,U.map.depthTexture.magFilter=An):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ke,U.map.depthTexture.magFilter=ke);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();D.isPointLight!==!0&&U.updateMatrices(D,M);let at=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let _t=0;_t<j;_t++){let $t=U.getCamera(_t);if(D.isPointLight){let J=U.camera,wt=U.matrix,It=D.distance||J.far;It!==J.far&&(J.far=It,J.updateProjectionMatrix()),Aa.setFromMatrixPosition(D.matrixWorld),J.position.copy(Aa),$h.copy(J.position),$h.add(v1[_t]),J.up.copy(b1[_t]),J.lookAt($h),J.updateMatrixWorld(),wt.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Df.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Df,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(a)}n=U.getFrustum(_t),_(y,M,$t,D,at,this.type)}U.isPointLightShadow!==!0&&this.type===mr&&v(U,M),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,S)};function v(E,y){let M=t.update(g);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new en(s.x,s.y,{format:es,type:Cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,M,h,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,M,d,g,null)}function A(E,y,M,N){let P=null,S=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)P=S;else if(P=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let R=P.uuid,L=y.uuid,z=c[R];z===void 0&&(z={},c[R]=z);let H=z[L];H===void 0&&(H=P.clone(),z[L]=H,y.addEventListener("dispose",C)),P=H}if(P.visible=y.visible,P.wireframe=y.wireframe,N===mr?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:f[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=i.properties.get(P);R.light=M}return P}function _(E,y,M,N,P,S){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===mr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let z=t.update(E),H=E.material;if(Array.isArray(H)){let D=z.groups;for(let U=0,Y=D.length;U<Y;U++){let X=D[U],j=H[X.materialIndex];if(j&&j.visible){let at=A(E,j,N,S);E.onBeforeShadow(i,E,y,M,z,at,X),i.renderBufferDirect(M,null,z,at,E,X),E.onAfterShadow(i,E,y,M,z,at,X)}}}else if(H.visible){let D=A(E,H,N,S);E.onBeforeShadow(i,E,y,M,z,D,null),i.renderBufferDirect(M,null,z,D,E,null),E.onAfterShadow(i,E,y,M,z,D,null)}}let L=E.children;for(let z=0,H=L.length;z<H;z++)_(L[z],y,M,N,P,S)}function C(E){E.target.removeEventListener("dispose",C);for(let M in c){let N=c[M],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function w1(i,t){function e(){let O=!1,Z=new be,st=null,ot=new be(0,0,0,0);return{setMask:function(vt){st!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){O=vt},setClear:function(vt,St,Jt,rt,ne){ne===!0&&(vt*=rt,St*=rt,Jt*=rt),Z.set(vt,St,Jt,rt),ot.equals(Z)===!1&&(i.clearColor(vt,St,Jt,rt),ot.copy(Z))},reset:function(){O=!1,st=null,ot.set(-1,0,0,0)}}}function n(){let O=!1,Z=!1,st=null,ot=null,vt=null;return{setReversed:function(St){if(Z!==St){let Jt=t.get("EXT_clip_control");St?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),Z=St;let rt=vt;vt=null,this.setClear(rt)}},getReversed:function(){return Z},setTest:function(St){St?Mt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(St){st!==St&&!O&&(i.depthMask(St),st=St)},setFunc:function(St){if(Z&&(St=rf[St]),ot!==St){switch(St){case Ro:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=St}},setLocked:function(St){O=St},setClear:function(St){vt!==St&&(vt=St,Z&&(St=1-St),i.clearDepth(St))},reset:function(){O=!1,st=null,ot=null,vt=null,Z=!1}}}function s(){let O=!1,Z=null,st=null,ot=null,vt=null,St=null,Jt=null,rt=null,ne=null;return{setTest:function(kt){O||(kt?Mt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(kt){Z!==kt&&!O&&(i.stencilMask(kt),Z=kt)},setFunc:function(kt,Tt,ie){(st!==kt||ot!==Tt||vt!==ie)&&(i.stencilFunc(kt,Tt,ie),st=kt,ot=Tt,vt=ie)},setOp:function(kt,Tt,ie){(St!==kt||Jt!==Tt||rt!==ie)&&(i.stencilOp(kt,Tt,ie),St=kt,Jt=Tt,rt=ie)},setLocked:function(kt){O=kt},setClear:function(kt){ne!==kt&&(i.clearStencil(kt),ne=kt)},reset:function(){O=!1,Z=null,st=null,ot=null,vt=null,St=null,Jt=null,rt=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],g=null,m=!1,x=null,v=null,A=null,_=null,C=null,E=null,y=null,M=new zt(0,0,0),N=0,P=!1,S=null,R=null,L=null,z=null,H=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),U=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),U=Y>=2);let j=null,at={},_t=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),J=new be().fromArray(_t),wt=new be().fromArray($t);function It(O,Z,st,ot){let vt=new Uint8Array(4),St=i.createTexture();i.bindTexture(O,St),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<st;Jt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Z+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return St}let Gt={};Gt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(tr),yt(!1),Qt(hh),Mt(i.CULL_FACE),lt(As);function Mt(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Vt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Le(O,Z){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[O]===Z?!1:(i.bindFramebuffer(O,Z),h[O]=Z,!0)}function Wt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function re(O,Z){let st=p,ot=!1;if(O){st=d.get(Z),st===void 0&&(st=[],d.set(Z,st));let vt=O.textures;if(st.length!==vt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Jt=vt.length;St<Jt;St++)st[St]=i.COLOR_ATTACHMENT0+St;st.length=vt.length,ot=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ot=!0);ot&&i.drawBuffers(st)}function me(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let et={[Es]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};et[Cd]=i.MIN,et[Rd]=i.MAX;let ft={[Id]:i.ZERO,[Pd]:i.ONE,[Ld]:i.SRC_COLOR,[fh]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[ph]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(O,Z,st,ot,vt,St,Jt,rt,ne,kt){if(O===As){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),O!==Td){if(O!==x||kt!==P){if((v!==Es||C!==Es)&&(i.blendEquation(i.FUNC_ADD),v=Es,C=Es),kt)switch(O){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",O);break}else switch(O){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",O);break}A=null,_=null,E=null,y=null,M.set(0,0,0),N=0,x=O,P=kt}return}vt=vt||Z,St=St||st,Jt=Jt||ot,(Z!==v||vt!==C)&&(i.blendEquationSeparate(et[Z],et[vt]),v=Z,C=vt),(st!==A||ot!==_||St!==E||Jt!==y)&&(i.blendFuncSeparate(ft[st],ft[ot],ft[St],ft[Jt]),A=st,_=ot,E=St,y=Jt),(rt.equals(M)===!1||ne!==N)&&(i.blendColor(rt.r,rt.g,rt.b,ne),M.copy(rt),N=ne),x=O,P=!1}function Rt(O,Z){O.side===Yn?Vt(i.CULL_FACE):Mt(i.CULL_FACE);let st=O.side===fn;Z&&(st=!st),yt(st),O.blending===gr&&O.transparent===!1?lt(As):lt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ot=O.stencilWrite;o.setTest(ot),ot&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Qt(O){O!==wd?(Mt(i.CULL_FACE),O!==R&&(O===hh?i.cullFace(i.BACK):O===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),R=O}function Bt(O){O!==L&&(U&&i.lineWidth(O),L=O)}function ae(O,Z,st){O?(Mt(i.POLYGON_OFFSET_FILL),(z!==Z||H!==st)&&(z=Z,H=st,a.getReversed()&&(Z=-Z,st=-st),i.polygonOffset(Z,st))):Vt(i.POLYGON_OFFSET_FILL)}function ue(O){O?Mt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function xe(O){O===void 0&&(O=i.TEXTURE0+D-1),j!==O&&(i.activeTexture(O),j=O)}function B(O,Z,st){st===void 0&&(j===null?st=i.TEXTURE0+D-1:st=j);let ot=at[st];ot===void 0&&(ot={type:void 0,texture:void 0},at[st]=ot),(ot.type!==O||ot.texture!==Z)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(O,Z||Gt[O]),ot.type=O,ot.texture=Z)}function qe(){let O=at[j];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(O){Yt("WebGLState:",O)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(O){Yt("WebGLState:",O)}}function ht(){try{i.texSubImage2D(...arguments)}catch(O){Yt("WebGLState:",O)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(O){Yt("WebGLState:",O)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Yt("WebGLState:",O)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Yt("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){Yt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){Yt("WebGLState:",O)}}function G(){try{i.texImage2D(...arguments)}catch(O){Yt("WebGLState:",O)}}function it(){try{i.texImage3D(...arguments)}catch(O){Yt("WebGLState:",O)}}function tt(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function ut(O,Z){f[O]!==Z&&(i.pixelStorei(O,Z),f[O]=Z)}function mt(O){J.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function K(O){wt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),wt.copy(O))}function Q(O,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let ot=st.get(O);ot===void 0&&(ot=i.getUniformBlockIndex(Z,O.name),i.uniformBlockBinding(Z,ot,ot),st.set(O,ot))}function pt(O,Z,st){let vt=c.get(Z).get(O);l[vt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,st),l[vt]=st)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,at={},h={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,v=null,A=null,_=null,C=null,E=null,y=null,M=new zt(0,0,0),N=0,P=!1,S=null,R=null,L=null,z=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Vt,bindFramebuffer:Le,getBoundFramebuffer:Wt,drawBuffers:re,useProgram:me,setBlending:lt,setMaterial:Rt,setFlipSided:yt,setCullFace:Qt,setLineWidth:Bt,setPolygonOffset:ae,setScissorTest:ue,activeTexture:xe,bindTexture:B,unbindTexture:qe,compressedTexImage2D:oe,compressedTexImage3D:Ee,texImage2D:G,texImage3D:it,pixelStorei:ut,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:pt,texStorage2D:I,texStorage3D:w,texSubImage2D:ht,texSubImage3D:Ge,compressedTexSubImage2D:Xt,compressedTexSubImage3D:jt,scissor:mt,viewport:K,reset:Pt}}function M1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,g=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,w){return m?new OffscreenCanvas(I,w):Yr("canvas")}function v(I,w,G){let it=1,tt=jt(I);if((tt.width>G||tt.height>G)&&(it=G/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ut=Math.floor(it*tt.width),mt=Math.floor(it*tt.height);h===void 0&&(h=x(ut,mt));let K=w?x(ut,mt):h;return K.width=ut,K.height=mt,K.getContext("2d").drawImage(I,0,0,ut,mt),qt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ut+"x"+mt+")."),K}else return"data"in I&&qt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function A(I){return I.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,w,G,it,tt,ut=!1){if(I!==null){if(i[I]!==void 0)return i[I];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&mt&&(K=mt.R16_EXT),G===i.SHORT&&mt&&(K=mt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),w===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&mt&&(K=mt.RG16_EXT),G===i.SHORT&&mt&&(K=mt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&mt&&(K=mt.RGB16_EXT),G===i.SHORT&&mt&&(K=mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let Q=ut?Xr:fe.getTransfer(tt);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===Te?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&mt&&(K=mt.RGBA16_EXT),G===i.SHORT&&mt&&(K=mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(I,w){let G;return I?w===null||w===ii||w===Rs?G=i.DEPTH24_STENCIL8:w===Hn?G=i.DEPTH32F_STENCIL8:w===xr&&(G=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ii||w===Rs?G=i.DEPTH_COMPONENT24:w===Hn?G=i.DEPTH_COMPONENT32F:w===xr&&(G=i.DEPTH_COMPONENT16),G}function M(I,w){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==ke&&I.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function N(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),g.register(I,w,w)}function P(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),g.unregister(w))}function S(I){L(I.target)}function R(I){z(I.target)}function L(I){I.removeEventListener("dispose",S),P(I),D(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function z(I){I.removeEventListener("dispose",R),P(I),Y(I)}function H(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):L(w))}p.clear(),f.clear()}function D(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,it=d.get(G);if(it){let tt=it[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(I),Object.keys(it).length===0&&d.delete(G)}n.remove(I)}function U(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,it=d.get(G);delete it[w.__cacheKey],a.memory.textures--}function Y(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let ut=0;ut<w.__webglFramebuffer[tt].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[tt][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let it=I.textures;for(let tt=0,ut=it.length;tt<ut;tt++){let mt=n.get(it[tt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(it[tt])}n.remove(I)}let X=0;function j(){X=0}function at(){return X}function _t(I){X=I}function $t(){let I=X;return I>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function J(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function wt(I,w){let G=n.get(I);if(I.isVideoTexture&&Ge(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let it=I.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function It(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){lt(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Gt(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){lt(G,I,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function Mt(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Rt(G,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Vt={[Fo]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},Le={[ke]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Xd]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},Wt={[Jd]:i.NEVER,[Lh]:i.ALWAYS,[Zd]:i.LESS,[Ih]:i.LEQUAL,[Kd]:i.EQUAL,[Ph]:i.GEQUAL,[jd]:i.GREATER,[Qd]:i.NOTEQUAL};function re(I,w){let G=w.magFilter,it=w.minFilter;if(w.type===Hn&&w.format!==pi&&w.format!==bi&&t.has("OES_texture_float_linear")===!1&&((G!==ke||it!==ke&&it!==dl)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ke,it=it!==ke&&it!==An&&w.mipmaps.length>0?dl:ke),i.texParameteri(I,i.TEXTURE_WRAP_S,Vt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Vt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Vt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Le[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Le[it]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ke||w.minFilter!==Mh&&w.minFilter!==Cs||w.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function me(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S),N(w));let it=w.source,tt=d.get(it);tt===void 0&&(tt={},d.set(it,tt));let ut=J(w);if(ut!==I.__cacheKey){tt[ut]===void 0&&(tt[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[ut].usedTimes++;let mt=tt[I.__cacheKey];mt!==void 0&&(tt[I.__cacheKey].usedTimes--,mt.usedTimes===0&&U(w)),I.__cacheKey=ut,I.__webglTexture=tt[ut].texture}return G}function et(I,w,G){return Math.floor(Math.floor(I/G)/w)}function ft(I,w,G,it){let ut=I.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,it,w.data);else{ut.sort((Pt,O)=>Pt.start-O.start);let mt=0;for(let Pt=1;Pt<ut.length;Pt++){let O=ut[mt],Z=ut[Pt],st=O.start+O.count,ot=et(Z.start,w.width,4),vt=et(O.start,w.width,4);Z.start<=st+1&&ot===vt&&et(Z.start+Z.count-1,w.width,4)===ot?O.count=Math.max(O.count,Z.start+Z.count-O.start):(++mt,ut[mt]=Z)}ut.length=mt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Pt=0,O=ut.length;Pt<O;Pt++){let Z=ut[Pt],st=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),vt=st%w.width,St=Math.floor(st/w.width),Jt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,vt,St,Jt,rt,G,it,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function lt(I,w,G){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let tt=me(I,w),ut=w.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+G);let mt=n.get(ut);if(ut.version!==mt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let rt=fe.getPrimaries(fe.workingColorSpace),ne=w.colorSpace===Ui?null:fe.getPrimaries(w.colorSpace),kt=w.colorSpace===Ui||rt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=v(w.image,!1,s.maxTextureSize);Q=Xt(w,Q);let pt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),O=E(w.internalFormat,pt,Pt,w.normalized,w.colorSpace,w.isVideoTexture);re(it,w);let Z,st=w.mipmaps,ot=w.isVideoTexture!==!0,vt=mt.__version===void 0||tt===!0,St=ut.dataReady,Jt=M(w,Q);if(w.isDepthTexture)O=y(w.format===bi,w.type),vt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,O,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,pt,Pt,null));else if(w.isDataTexture)if(st.length>0){ot&&vt&&e.texStorage2D(i.TEXTURE_2D,Jt,O,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)Z=st[rt],ot?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,pt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,rt,O,Z.width,Z.height,0,pt,Pt,Z.data);w.generateMipmaps=!1}else ot?(vt&&e.texStorage2D(i.TEXTURE_2D,Jt,O,Q.width,Q.height),St&&ft(w,Q,pt,Pt)):e.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,pt,Pt,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,O,st[0].width,st[0].height,Q.depth);for(let rt=0,ne=st.length;rt<ne;rt++)if(Z=st[rt],w.format!==si)if(pt!==null)if(ot){if(St)if(w.layerUpdates.size>0){let kt=zh(Z.width,Z.height,w.format,w.type);for(let Tt of w.layerUpdates){let ie=Z.data.subarray(Tt*kt/Z.data.BYTES_PER_ELEMENT,(Tt+1)*kt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Tt,Z.width,Z.height,1,pt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,Q.depth,pt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,O,Z.width,Z.height,Q.depth,0,Z.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,Q.depth,pt,Pt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,O,Z.width,Z.height,Q.depth,0,pt,Pt,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&vt&&e.texStorage2D(i.TEXTURE_2D,Jt,O,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)Z=st[rt],w.format!==si?pt!==null?ot?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,pt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,O,Z.width,Z.height,0,Z.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,pt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,rt,O,Z.width,Z.height,0,pt,Pt,Z.data)}else if(w.isDataArrayTexture)if(ot){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,O,Q.width,Q.height,Q.depth),St)if(w.layerUpdates.size>0){let rt=zh(Q.width,Q.height,w.format,w.type);for(let ne of w.layerUpdates){let kt=Q.data.subarray(ne*rt/Q.data.BYTES_PER_ELEMENT,(ne+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,Q.width,Q.height,1,pt,Pt,kt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,Pt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,pt,Pt,Q.data);else if(w.isData3DTexture)ot?(vt&&e.texStorage3D(i.TEXTURE_3D,Jt,O,Q.width,Q.height,Q.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,Pt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,pt,Pt,Q.data);else if(w.isFramebufferTexture){if(vt)if(ot)e.texStorage2D(i.TEXTURE_2D,Jt,O,Q.width,Q.height);else{let rt=Q.width,ne=Q.height;for(let kt=0;kt<Jt;kt++)e.texImage2D(i.TEXTURE_2D,kt,O,rt,ne,0,pt,Pt,null),rt>>=1,ne>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),f.add(w),rt.onpaint=ie=>{let $e=ie.changedElements;for(let Kn of f)$e.includes(Kn.image)&&(Kn.needsUpdate=!0)},rt.requestPaint();return}let ne;try{ne=rt.getElementImageDefaultSize(Q)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;rt.requestPaint();return}let kt=Math.ceil(ne.width),Tt=Math.ceil(ne.height);if(kt===0||Tt===0)return;(vt||I.__width!==kt||I.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=kt,I.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:kt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&vt){let rt=jt(st[0]);e.texStorage2D(i.TEXTURE_2D,Jt,O,rt.width,rt.height)}for(let rt=0,ne=st.length;rt<ne;rt++)Z=st[rt],ot?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt,Pt,Z):e.texImage2D(i.TEXTURE_2D,rt,O,pt,Pt,Z);w.generateMipmaps=!1}else if(ot){if(vt){let rt=jt(Q);e.texStorage2D(i.TEXTURE_2D,Jt,O,rt.width,rt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Pt,Q)}else e.texImage2D(i.TEXTURE_2D,0,O,pt,Pt,Q);A(w)&&w.mipmapsAutoUpdate===!0&&_(it),mt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Rt(I,w,G){if(w.image.length!==6)return;let it=me(I,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ut=n.get(tt);if(tt.version!==ut.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let mt=fe.getPrimaries(fe.workingColorSpace),K=w.colorSpace===Ui?null:fe.getPrimaries(w.colorSpace),Q=w.colorSpace===Ui||mt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=w.isCompressedTexture||w.image[0].isCompressedTexture,Pt=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Tt=0;Tt<6;Tt++)!pt&&!Pt?O[Tt]=v(w.image[Tt],!0,s.maxCubemapSize):O[Tt]=Pt?w.image[Tt].image:w.image[Tt],O[Tt]=Xt(w,O[Tt]);let Z=O[0],st=r.convert(w.format,w.colorSpace),ot=r.convert(w.type),vt=E(w.internalFormat,st,ot,w.normalized,w.colorSpace),St=w.isVideoTexture!==!0,Jt=ut.__version===void 0||it===!0,rt=tt.dataReady,ne=M(w,Z);re(i.TEXTURE_CUBE_MAP,w);let kt;if(w.isDepthTexture){if(vt=y(w.format===bi,w.type),Jt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,vt,Z.width,Z.height,0,st,ot,null)}else if(pt){St&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,vt,Z.width,Z.height);for(let Tt=0;Tt<6;Tt++){kt=O[Tt].mipmaps;for(let ie=0;ie<kt.length;ie++){let $e=kt[ie];w.format!==si?st!==null?St?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,$e.width,$e.height,st,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,vt,$e.width,$e.height,0,$e.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,$e.width,$e.height,st,ot,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,vt,$e.width,$e.height,0,st,ot,$e.data)}}}else{if(kt=w.mipmaps,St&&Jt){kt.length>0&&ne++;let Tt=jt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,vt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Pt){St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,O[Tt].width,O[Tt].height,st,ot,O[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,vt,O[Tt].width,O[Tt].height,0,st,ot,O[Tt].data);for(let ie=0;ie<kt.length;ie++){let Kn=kt[ie].image[Tt].image;St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,Kn.width,Kn.height,st,ot,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,vt,Kn.width,Kn.height,0,st,ot,Kn.data)}}else{St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,st,ot,O[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,vt,st,ot,O[Tt]);for(let ie=0;ie<kt.length;ie++){let $e=kt[ie];St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,st,ot,$e.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,vt,st,ot,$e.image[Tt])}}}A(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ut.__version=tt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function yt(I,w,G,it,tt,ut){let mt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=E(G.internalFormat,mt,K,G.normalized,G.colorSpace),pt=n.get(w),Pt=n.get(G);if(Pt.__renderTarget=w,!pt.__hasExternalTextures){let O=Math.max(1,w.width>>ut),Z=Math.max(1,w.height>>ut);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ut,Q,O,Z,w.depth,0,mt,K,null):e.texImage2D(tt,ut,Q,O,Z,0,mt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,Pt.__webglTexture,0,Ee(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,Pt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let it=w.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ut=y(w.stencilBuffer,tt),mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(w),ut,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,I)}else{let it=w.textures;for(let tt=0;tt<it.length;tt++){let ut=it[tt],mt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),Q=E(ut.internalFormat,mt,K,ut.normalized,ut.colorSpace);ht(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(w),Q,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(I,w,G){let it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(w.depthTexture);tt.__renderTarget=w;let ut=it?w.depthTexture.image[0]:w.depthTexture.image;(!tt.__webglTexture||ut.width!==w.width||ut.height!==w.height)&&(ut.width=w.width,ut.height=w.height,w.depthTexture.needsUpdate=!0),it?Mt(w.depthTexture,0):wt(w.depthTexture,0);let mt=tt.__webglTexture,K=Ee(w),Q=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,pt=w.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===pi)ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,mt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,mt,0);else if(w.depthTexture.format===bi)ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,mt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=it}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)Bt(w.__webglFramebuffer[it],I,it);else I.texture.mipmaps.length>0?Bt(w.__webglFramebuffer[0],I,0):Bt(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),Qt(w.__webglDepthbuffer[it],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ut)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Qt(w.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,w,G){let it=n.get(I);w!==void 0&&yt(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ae(I)}function xe(I){let w=I.texture,G=n.get(I),it=n.get(w);I.addEventListener("dispose",R),N(I);let tt=I.textures,ut=I.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<w.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(mt)for(let K=0,Q=tt.length;K<Q;K++){let pt=n.get(tt[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ht(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Q=tt[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let pt=r.convert(Q.format,Q.colorSpace),Pt=r.convert(Q.type),O=E(Q.internalFormat,pt,Pt,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=Ee(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),re(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)yt(G.__webglFramebuffer[K][Q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else yt(G.__webglFramebuffer[K],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let K=0,Q=tt.length;K<Q;K++){let pt=tt[K],Pt=n.get(pt),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Pt.__webglTexture),re(O,pt),yt(G.__webglFramebuffer,I,pt,i.COLOR_ATTACHMENT0+K,O,0),A(pt)&&_(O)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),re(K,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)yt(G.__webglFramebuffer[Q],I,w,i.COLOR_ATTACHMENT0,K,Q);else yt(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,K,0);A(w)?_(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ae(I)}function B(I){let w=I.textures;for(let G=0,it=w.length;G<it;G++){let tt=w[G];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let ut=C(I),mt=n.get(tt).__webglTexture;e.bindTexture(ut,mt),_(ut),e.unbindTexture()}}}let qe=[];function oe(I){if(I.samples>0){if(ht(I)===!1){let w=I.textures,G=I.width,it=I.height,tt=i.COLOR_BUFFER_BIT,ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(I),K=w.length>1;if(K)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Pt=n.get(w[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,tt,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qe.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Pt=n.get(w[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ee(I){return Math.min(s.maxSamples,I.samples)}function ht(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(I){let w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Xt(I,w){let G=I.colorSpace,it=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==gs&&G!==Ui&&(fe.getTransfer(G)===Te?(it!==si||tt!==Pn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",G)),w}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=j,this.getTextureUnits=at,this.setTextureUnits=_t,this.setTexture2D=wt,this.setTexture2DArray=It,this.setTexture3D=Gt,this.setTextureCube=Mt,this.rebindTextures=ue,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ht,this.dispose=H}function S1(i,t){function e(n,s=Ui){let r,a=fe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===Th)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===si)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===va||n===ba||n===_a||n===wa)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===_l||n===wl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===Tl||n===Al||n===El||n===Cl||n===Ma||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===Tl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===kl||n===Bl||n===zl||n===Hl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===$l||n===Sa||n===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function C1(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Oh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,A,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,A):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===fn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===fn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),A=v.envMap,_=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wf),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,A){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=A*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===fn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R1(i,t,e,n){let s={},r={};function a(v,A){let _=A.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,A){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let C=A.program;n.updateUBOMapping(v,C);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let A=i.createBuffer(),_=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,_,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],_=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,y=_.length;E<y;E++){let M=_[E];if(Array.isArray(M))for(let N=0,P=M.length;N<P;N++)u(M[N],E,N,C);else u(M,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,A,_,C){if(h(v,A,_,C)===!0){let E=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let N=0;N<y.length;N++){let P=y[N],S=g(P,!0);f(P,v.__data,M),M+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function f(v,A,_){typeof v=="number"||typeof v=="boolean"?A[_]=v:v.isMatrix3?(A[_]=v.elements[0],A[_+1]=v.elements[1],A[_+2]=v.elements[2],A[_+3]=0,A[_+4]=v.elements[3],A[_+5]=v.elements[4],A[_+6]=v.elements[5],A[_+7]=0,A[_+8]=v.elements[6],A[_+9]=v.elements[7],A[_+10]=v.elements[8],A[_+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-_),_):v.toArray(A,_)}function h(v,A,_,C){let E=v.value,y=A+"_"+_;if(Array.isArray(E)){C[y]===void 0&&(C[y]=[]);let M=C[y],N=!1;for(let P=0;P<E.length;P++)d(E[P],M,P)===!0&&(N=!0);return N}return d(E,C,y)}function d(v,A,_){if(A[_]===void 0)return typeof v=="number"||typeof v=="boolean"?A[_]=v:ArrayBuffer.isView(v)?A[_]=v.slice():A[_]=v.clone(),!0;{let C=A[_];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let A=v.uniforms,_=0,C=16;for(let y=0,M=A.length;y<M;y++){let N=Array.isArray(A[y])?A[y]:[A[y]];for(let P=0,S=N.length;P<S;P++){let R=N[P],L=Array.isArray(R.value)?R.value:[R.value],z=Array.isArray(A[y])||Array.isArray(R.value),H=_;for(let U=0,Y=L.length;U<Y;U++){let X=L[U],j=g(X,z),at=_%C,_t=at%j.boundary,$t=at+_t;_+=_t,$t!==0&&C-$t<j.storage&&(_+=C-$t),U===0&&(H=_),_+=j.storage}let D=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new D((_-H)/Float32Array.BYTES_PER_ELEMENT),R.__offset=H}}let E=_%C;return E>0&&(_+=C-E),v.__size=_,v.__cache={},this}function g(v,A){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}function P1(){return _i===null&&(_i=new Zr(I1,16,16,es,Cn),_i.name="DFG_LUT",_i.minFilter=An,_i.magFilter=An,_i.wrapS=di,_i.wrapT=di,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Xm,Ym,qm,$m,Jm,Zm,Km,jm,Qm,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,y0,v0,b0,_0,w0,M0,S0,T0,A0,E0,C0,R0,I0,P0,L0,D0,N0,U0,F0,O0,k0,B0,z0,H0,G0,V0,W0,X0,Y0,q0,$0,J0,Z0,K0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,vg,bg,_g,wg,Mg,Sg,Tg,Ag,Eg,Cg,Rg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,kg,Bg,zg,Hg,Gg,Vg,Wg,Xg,Yg,qg,$g,Jg,Zg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,vx,bx,_x,wx,Mx,se,Ca,tc,Sx,mf,Tx,Jh,At,wi,jl,Ex,Uf,gf,Dx,Nx,Ff,Of,Ux,Fx,Ox,br,$x,kf,Bf,zf,Hf,Gf,Vf,xf,yf,vf,bf,_f,Zh,Kh,jh,qh,vr,Oy,ky,Sf,Gy,Ql,$y,Zy,jy,t1,n1,r1,tu,eu,f1,x1,y1,v1,b1,Df,Aa,$h,T1,A1,nu,iu,E1,Wf,I1,_i,nc,Ln=Os(()=>{Yh();Yh();Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,s0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,r0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,m0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,G0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,V0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ox=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Xm,alphahash_pars_fragment:Ym,alphamap_fragment:qm,alphamap_pars_fragment:$m,alphatest_fragment:Jm,alphatest_pars_fragment:Zm,aomap_fragment:Km,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:d0,color_vertex:f0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:y0,emissivemap_pars_fragment:v0,colorspace_fragment:b0,colorspace_pars_fragment:_0,envmap_fragment:w0,envmap_common_pars_fragment:M0,envmap_pars_fragment:S0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:C0,fog_fragment:R0,fog_pars_fragment:I0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:L0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:N0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:k0,lights_phong_fragment:B0,lights_phong_pars_fragment:z0,lights_physical_fragment:H0,lights_physical_pars_fragment:G0,lights_fragment_begin:V0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:Y0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:Z0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:ag,morphtarget_vertex:og,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:vg,premultiplied_alpha_fragment:bg,project_vertex:_g,dithering_fragment:wg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Eg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Rg,skinbase_vertex:Ig,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:kg,transmission_pars_fragment:Bg,uv_pars_fragment:zg,uv_pars_vertex:Hg,uv_vertex:Gg,worldpos_vertex:Vg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:Yg,backgroundCube_frag:qg,cube_vert:$g,cube_frag:Jg,depth_vert:Zg,depth_frag:Kg,distance_vert:jg,distance_frag:Qg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ax,meshlambert_frag:ox,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:dx,meshphong_frag:fx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:yx,points_frag:vx,shadow_vert:bx,shadow_frag:_x,sprite_vert:wx,sprite_frag:Mx},Ca=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yi(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:As});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===Cs&&(e.minFilter=An),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fr(1,10,null),this._boxMesh=new ee(new yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ni||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Sx=256,mf=256,Tx=512,Jh=class{constructor(t){this._cubeMapGenerator=new tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zl(6/r),16),Sx),o=Math.min(2*a,mf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ec(a,!1,!1),n.texture.minFilter=An);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ax());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ni||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),mf),Tx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};At={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},wi={basic:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:_n([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:_n([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new zt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:_n([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:_n([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:_n([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:_n([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:_n([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:_n([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:_n([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:_n([At.lights,At.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};wi.physical={uniforms:_n([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};jl={r:0,b:0,g:0},Ex=new te,Uf=new Kt;Uf.set(-1,0,0,0,1,0,0,0,1);gf=256,Dx=3,Nx=20,Ff=256,Of=16,Ux=3,Fx=new F,Ox=new zt,br=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Ox));let m=new fr(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,Zl(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===ts?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ec(t,!1,!1),n=Math.log2(t)-Dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kx(),this._integrationMaterial=Bx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ux)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};$x={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};kf=new En,Bf=new Li(1,1),zf=new ta(1),Hf=new $r,Gf=new Ho,Vf=new Qr,xf=[],yf=[],vf=new Float32Array(16),bf=new Float32Array(9),_f=new Float32Array(4);Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=my(e.type)}},Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};Oy=37297,ky=0;Sf=new Kt;Gy={[mh]:"Linear",[gh]:"Reinhard",[xh]:"Cineon",[yh]:"ACESFilmic",[bh]:"AgX",[_h]:"Neutral",[vh]:"Custom"};Ql=new F;$y=/^[ \t]*#include +<([\w\d./]+)>/gm;Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;jy={[Ts]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};t1={[ts]:"ENVMAP_MODE_REFRACTION"};n1={[ul]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};r1=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eu(t),e.set(t,n)),n}},eu=class{constructor(t){this.id=r1++,this.code=t,this.usedTimes=0}};f1=0;x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],b1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Df=new te,Aa=new F,$h=new F;T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:T1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new nu,x={},v=e.getContextAttributes(),A=null,_=null,C=[],E=[],y=new ct,M=null,N=null,P=new Qe;P.viewport=new be;let S=new Qe;S.viewport=new be;let R=[P,S],L=new cl,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let wt=C[J];return wt===void 0&&(wt=new rr,C[J]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(J){let wt=C[J];return wt===void 0&&(wt=new rr,C[J]=wt),wt.getGripSpace()},this.getHand=function(J){let wt=C[J];return wt===void 0&&(wt=new rr,C[J]=wt),wt.getHandSpace()};function D(J){let wt=E.indexOf(J.inputSource);if(wt===-1)return;let It=C[wt];It!==void 0&&(It.update(J.inputSource,J.frame,c||a),It.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<C.length;J++){let wt=E[J];wt!==null&&(E[J]=null,C[J].disconnect(wt))}z=null,H=null,m.reset();for(let J in x)delete x[J];if(t.setRenderTarget(A),d=null,h=null,f=null,s=null,_=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Gt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=v.stencil?bi:pi,Gt=v.stencil?Rs:ii);let Vt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new en(h.textureWidth,h.textureHeight,{format:si,type:Pn,depthTexture:new Li(h.textureWidth,h.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let It={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new en(d.framebufferWidth,d.framebufferHeight,{format:si,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let wt=0;wt<J.removed.length;wt++){let It=J.removed[wt],Gt=E.indexOf(It);Gt>=0&&(E[Gt]=null,C[Gt].disconnect(It))}for(let wt=0;wt<J.added.length;wt++){let It=J.added[wt],Gt=E.indexOf(It);if(Gt===-1){for(let Vt=0;Vt<C.length;Vt++)if(Vt>=E.length){E.push(It),Gt=Vt;break}else if(E[Vt]===null){E[Vt]=It,Gt=Vt;break}if(Gt===-1)break}let Mt=C[Gt];Mt&&Mt.connect(It)}}function X(J,wt){wt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(wt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let wt=J.near,It=J.far;m.texture!==null&&(m.depthNear>0&&(wt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),L.near=S.near=P.near=wt,L.far=S.far=P.far=It,(z!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,H=L.far),L.layers.mask=J.layers.mask|6,P.layers.mask=L.layers.mask&-5,S.layers.mask=L.layers.mask&-3;let Gt=J.parent,Mt=L.cameras;X(L,Gt);for(let Vt=0;Vt<Mt.length;Vt++)X(Mt[Vt],Gt);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),j(J,L,Gt)};function j(J,wt,It){It===null?J.matrix.copy(wt.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(wt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(wt.projectionMatrix),J.projectionMatrixInverse.copy(wt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return x[J]};let at=null;function _t(J,wt){if(u=wt.getViewerPose(c||a),p=wt,u!==null){let It=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Gt=!1;It.length!==L.cameras.length&&(L.cameras.length=0,Gt=!0);for(let Wt=0;Wt<It.length;Wt++){let re=It[Wt],me=null;if(d!==null)me=d.getViewport(re);else{let ft=f.getViewSubImage(h,re);me=ft.viewport,Wt===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let et=R[Wt];et===void 0&&(et=new Qe,et.layers.enable(Wt),et.viewport=new be,R[Wt]=et),et.matrix.fromArray(re.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(re.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(me.x,me.y,me.width,me.height),Wt===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Gt===!0&&L.cameras.push(et)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Wt=f.getDepthInformation(It[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Wt=0;Wt<It.length;Wt++){let re=It[Wt].camera;if(re){let me=x[re];me||(me=new ea,x[re]=me);let et=f.getCameraImage(re);me.sourceTexture=et}}}}for(let It=0;It<C.length;It++){let Gt=E[It],Mt=C[It];Gt!==null&&Mt!==void 0&&Mt.update(Gt,wt,c||a)}at&&at(J,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),p=null}let $t=new Nf;$t.setAnimationLoop(_t),this.setAnimationLoop=function(J){at=J},this.dispose=function(){}}},E1=new te,Wf=new Kt;Wf.set(-1,0,0,0,1,0,0,0,1);I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;nc=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=d,m=new Set([vl,yl,xl]),x=new Set([Pn,ii,xr,Rs,pl,ml]),v=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,y=[],M=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,S=!1,R=null,L=null,z=null,H=null;this._outputColorSpace=dn;let D=0,U=0,Y=null,X=-1,j=null,at=new be,_t=new be,$t=null,J=new zt(0),wt=0,It=e.width,Gt=e.height,Mt=1,Vt=null,Le=null,Wt=new be(0,0,It,Gt),re=new be(0,0,It,Gt),me=!1,et=new qi,ft=new Go,lt=!1,Rt=!1,yt=new te,Qt=new F,Bt=new be,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function xe(){return Y===null?Mt:1}let B=n;function qe(T,k){return e.getContext(T,k)}let oe,Ee,ht,Ge,Xt,jt,I,w,G,it,tt,ut,mt,K,Q,pt,Pt,O,Z,st,ot,vt,St;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),B===null){let k="webgl2";if(B=qe(k,T),B===null)throw qe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(T){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Yt("WebGLRenderer: "+T.message),T}function Jt(){oe=new Gx(B),oe.init(),ot=new S1(B,oe),Ee=new Px(B,oe,t,ot),ht=new w1(B,oe),Ee.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),L=B.createFramebuffer(),z=B.createFramebuffer(),H=B.createFramebuffer(),Ge=new Xx(B),Xt=new l1,jt=new M1(B,oe,ht,Xt,Ee,ot,Ge),I=new Hx(P),w=new Wm(B),vt=new Rx(B,w),G=new Vx(B,w,Ge,vt),it=new qx(B,G,w,vt,Ge),O=new Yx(B,Ee,jt),Q=new Lx(Xt),tt=new o1(P,I,oe,Ee,vt,Q),ut=new C1(P,Xt),mt=new h1,K=new g1(oe),Pt=new Cx(P,I,ht,it,p,l),pt=new _1(P,it,Ee),St=new R1(B,Ge,Ee,ht),Z=new Ix(B,oe,Ge),st=new Wx(B,oe,Ge),Ge.programs=tt.programs,P.capabilities=Ee,P.extensions=oe,P.properties=Xt,P.renderLists=mt,P.shadowMap=pt,P.state=ht,P.info=Ge}g!==Pn&&(N=new Jx(g,e.width,e.height,o,s,r));let rt=new iu(P,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(It,Gt,!1))},this.getSize=function(T){return T.set(It,Gt)},this.setSize=function(T,k,$=!0){if(rt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,Gt=k,e.width=Math.floor(T*Mt),e.height=Math.floor(k*Mt),$===!0&&(e.style.width=T+"px",e.style.height=k+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(It*Mt,Gt*Mt).floor()},this.setDrawingBufferSize=function(T,k,$){It=T,Gt=k,Mt=$,e.width=Math.floor(T*$),e.height=Math.floor(k*$),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(g===Pn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(at)},this.getViewport=function(T){return T.copy(Wt)},this.setViewport=function(T,k,$,V){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,k,$,V),ht.viewport(at.copy(Wt).multiplyScalar(xe()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,k,$,V){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,k,$,V),ht.scissor(_t.copy(re).multiplyScalar(xe()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){ht.setScissorTest(me=T)},this.setOpaqueSort=function(T){Vt=T},this.setTransparentSort=function(T){Le=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,$=!0){let V=0;if(T){let W=!1;if(Y!==null){let gt=Y.texture.format;W=m.has(gt)}if(W){let gt=Y.texture.type,Dt=x.has(gt),xt=Pt.getClearColor(),Et=Pt.getClearAlpha(),Ht=xt.r,Zt=xt.g,de=xt.b;Dt?(v[0]=Ht,v[1]=Zt,v[2]=de,v[3]=Et,B.clearBufferuiv(B.COLOR,0,v)):(A[0]=Ht,A[1]=Zt,A[2]=de,A[3]=Et,B.clearBufferiv(B.COLOR,0,A))}else V|=B.COLOR_BUFFER_BIT}k&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),N!==null&&N.dispose(),Pt.dispose(),mt.dispose(),K.dispose(),jt.dispose(),Xt.dispose(),I.dispose(),it.dispose(),G.dispose(),vt.dispose(),St.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Au),rt.removeEventListener("sessionend",Eu),os.stop()};function ne(T){T.preventDefault(),Nh("WebGLRenderer: Context Lost."),S=!0}function kt(){Nh("WebGLRenderer: Context Restored."),S=!1;let T=Ge.autoReset,k=pt.enabled,$=pt.autoUpdate,V=pt.needsUpdate,W=pt.type;Jt(),Ge.autoReset=T,pt.enabled=k,pt.autoUpdate=$,pt.needsUpdate=V,pt.type=W}function Tt(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){let k=T.target;k.removeEventListener("dispose",ie),$e(k)}function $e(T){Kn(T),Xt.remove(T)}function Kn(T){let k=Xt.get(T).programs;k!==void 0&&(k.forEach(function($){tt.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,$,V,W,gt){k===null&&(k=ae);let Dt=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=Ep(T,k,$,V,W);ht.setMaterial(V,Dt);let Et=$.index,Ht=1;if(V.wireframe===!0){if(Et=G.getWireframeAttribute($),Et===void 0)return;Ht=2}let Zt=$.drawRange,de=$.attributes.position,Ot=Zt.start*Ht,le=(Zt.start+Zt.count)*Ht;gt!==null&&(Ot=Math.max(Ot,gt.start*Ht),le=Math.min(le,(gt.start+gt.count)*Ht)),Et!==null?(Ot=Math.max(Ot,0),le=Math.min(le,Et.count)):de!=null&&(Ot=Math.max(Ot,0),le=Math.min(le,de.count));let Ve=le-Ot;if(Ve<0||Ve===1/0)return;vt.setup(W,V,xt,$,Et);let Ie,Ce=Z;if(Et!==null&&(Ie=w.get(Et),Ce=st,Ce.setIndex(Ie)),W.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*xe()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(W.isLine){let mn=V.linewidth;mn===void 0&&(mn=1),ht.setLineWidth(mn*xe()),W.isLineSegments?Ce.setMode(B.LINES):W.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else W.isPoints?Ce.setMode(B.POINTS):W.isSprite&&Ce.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let mn=W._multiDrawStarts,Nt=W._multiDrawCounts,Sn=W._multiDrawCount,ve=Et?w.get(Et).bytesPerElement:1,ls=Xt.get(V).currentProgram.getUniforms();for(let gn=0;gn<Sn;gn++)ls.setValue(B,"_gl_DrawID",gn),Ce.render(mn[gn]/ve,Nt[gn])}else if(W.isInstancedMesh)Ce.renderInstances(Ot,Ve,W.count);else if($.isInstancedBufferGeometry){let mn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,mn);Ce.renderInstances(Ot,Ve,Nt)}else Ce.render(Ot,Ve)};function Tu(T,k,$,V){R!==null&&T.isNodeMaterial&&R.setObject(V,T),lt===!0&&Q.setState(T,$,!1),T.transparent===!0&&T.side===Yn&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,Dr(T,k,V),T.side=vi,T.needsUpdate=!0,Dr(T,k,V),T.side=Yn):Dr(T,k,V)}this.compile=function(T,k,$=null){$===null&&($=T),R!==null&&R.renderStart(T,k,$),E=K.get($),E.init(k),M.push(E),$.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),Rt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,Rt),lt===!0&&Q.setGlobalState(this.clippingPlanes,k),R!==null&&pt.render(E.state.shadowsArray,$,k);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let Dt=0;Dt<gt.length;Dt++){let xt=gt[Dt];Tu(xt,$,k,W),V.add(xt)}else Tu(gt,$,k,W),V.add(gt)}),E=M.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(T,k,$=null){let V=this.compile(T,k,$);return new Promise(W=>{function gt(){if(V.forEach(function(Dt){let Et=Xt.get(Dt).currentProgram;(Et===void 0||Et.isReady())&&V.delete(Dt)}),V.size===0){W(T);return}setTimeout(gt,10)}oe.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let _c=null;function Tp(T){_c&&_c(T)}function Au(){os.stop()}function Eu(){os.start()}let os=new Nf;os.setAnimationLoop(Tp),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(T){_c=T,rt.setAnimationLoop(T),T===null?os.stop():os.start()},rt.addEventListener("sessionstart",Au),rt.addEventListener("sessionend",Eu),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;R!==null&&R.renderStart(T,k);let $=rt.enabled===!0&&rt.isPresenting===!0,V=N!==null&&(Y===null||$)&&N.begin(P,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,k,Y),E=K.get(T,M.length),E.init(k),E.state.textureUnits=jt.getTextureUnits(),M.push(E),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ft.setFromArrayCamera(k):et.setFromProjectionMatrix(yt,Vn,k.reversedDepth),Rt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,Rt),C=mt.get(T,y.length),C.init(),y.push(C),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Dt=P.xr.getDepthSensingMesh();Dt!==null&&wc(Dt,k,-1/0,P.sortObjects)}wc(T,k,0,P.sortObjects),C.finish(),R!==null&&R.updateLights(E.state.lightsArray),P.sortObjects===!0&&C.sort(Vt,Le),ue=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ue&&Pt.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&Q.beginShadows();let W=E.state.shadowsArray;if(pt.render(W,T,k),lt===!0&&Q.endShadows(),(V&&N.hasRenderPass())===!1){let Dt=C.opaque,xt=C.transmissive;if(E.setupLights(),k.isArrayCamera){let Et=k.cameras;if(xt.length>0)for(let Ht=0,Zt=Et.length;Ht<Zt;Ht++){let de=Et[Ht];Ru(Dt,xt,T,de)}ue&&Pt.render(T);for(let Ht=0,Zt=Et.length;Ht<Zt;Ht++){let de=Et[Ht];Cu(C,T,de,de.viewport)}}else xt.length>0&&Ru(Dt,xt,T,k),ue&&Pt.render(T),Cu(C,T,k)}Y!==null&&U===0&&(jt.updateMultisampleRenderTarget(Y),jt.updateRenderTargetMipmap(Y)),V&&N.end(P),T.isScene===!0&&T.onAfterRender(P,T,k),vt.resetDefaultState(),X=-1,j=null,M.pop(),M.length>0?(E=M[M.length-1],jt.setTextureUnits(E.state.textureUnits),lt===!0&&Q.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,R!==null&&R.renderEnd()};function wc(T,k,$,V){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Dt=k.isArrayCamera?ft:et;if(!T.frustumCulled||T.intersectsFrustum(Dt)){V&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);let xt=it.update(T),Et=T.material;Et.visible&&C.push(T,xt,Et,$,Bt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=k.isArrayCamera?ft:et;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let xt=it.update(T),Et=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Bt.copy(xt.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){let Ht=xt.groups;for(let Zt=0,de=Ht.length;Zt<de;Zt++){let Ot=Ht[Zt],le=Et[Ot.materialIndex];le&&le.visible&&C.push(T,xt,le,$,Bt.z,Ot,k)}}else Et.visible&&C.push(T,xt,Et,$,Bt.z,null,k)}}}let gt=T.children;for(let Dt=0,xt=gt.length;Dt<xt;Dt++)wc(gt[Dt],k,$,V)}function Cu(T,k,$,V){let{opaque:W,transmissive:gt,transparent:Dt}=T;E.setupLightsView($),lt===!0&&Q.setGlobalState(P.clippingPlanes,$),V&&ht.viewport(at.copy(V)),W.length>0&&$a(W,k,$),gt.length>0&&$a(gt,k,$),Dt.length>0&&$a(Dt,k,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ru(T,k,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Ot=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new en(1,1,{generateMipmaps:!0,type:Ot?Cn:Pn,minFilter:Cs,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let gt=E.state.transmissionRenderTarget[V.id],Dt=V.viewport||at;gt.setSize(Dt.z*P.transmissionResolutionScale,Dt.w*P.transmissionResolutionScale);let xt=P.getRenderTarget(),Et=P.getActiveCubeFace(),Ht=P.getActiveMipmapLevel();P.setRenderTarget(gt),P.getClearColor(J),wt=P.getClearAlpha(),wt<1&&P.setClearColor(16777215,.5),P.clear(),ue&&Pt.render($);let Zt=P.toneMapping;P.toneMapping=qn;let de=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),lt===!0&&Q.setGlobalState(P.clippingPlanes,V),$a(T,$,V),jt.updateMultisampleRenderTarget(gt),jt.updateRenderTargetMipmap(gt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let le=0,Ve=k.length;le<Ve;le++){let Ie=k[le],{object:Ce,geometry:mn,material:Nt,group:Sn}=Ie;if(Nt.side===Yn&&Ce.layers.test(V.layers)){let ve=Nt.side;Nt.side=fn,Nt.needsUpdate=!0,Iu(Ce,$,V,mn,Nt,Sn),Nt.side=ve,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(jt.updateMultisampleRenderTarget(gt),jt.updateRenderTargetMipmap(gt))}P.setRenderTarget(xt,Et,Ht),P.setClearColor(J,wt),de!==void 0&&(V.viewport=de),P.toneMapping=Zt}function $a(T,k,$){let V=k.isScene===!0?k.overrideMaterial:null;for(let W=0,gt=T.length;W<gt;W++){let Dt=T[W],{object:xt,geometry:Et,group:Ht}=Dt,Zt=Dt.material;Zt.allowOverride===!0&&V!==null&&(Zt=V),xt.layers.test($.layers)&&Iu(xt,k,$,Et,Zt,Ht)}}function Iu(T,k,$,V,W,gt){R!==null&&W.isNodeMaterial&&R.setObject(T,W),T.onBeforeRender(P,k,$,V,W,gt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(P,k,$,V,T,gt),W.transparent===!0&&W.side===Yn&&W.forceSinglePass===!1?(W.side=fn,W.needsUpdate=!0,P.renderBufferDirect($,k,V,W,T,gt),W.side=vi,W.needsUpdate=!0,P.renderBufferDirect($,k,V,W,T,gt),W.side=Yn):P.renderBufferDirect($,k,V,W,T,gt),T.onAfterRender(P,k,$,V,W,gt)}function Pu(T){let k=0;for(let $ of T)$.texture!==null&&k++;return k}function Dr(T,k,$){k.isScene!==!0&&(k=ae);let V=Xt.get(T),W=E.state.lights,gt=E.state.shadowsArray,Dt=W.state.version,xt=tt.getParameters(T,W.state,gt,k,$,E.state.lightProbeGridArray),Et=tt.getProgramCacheKey(xt),Ht=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,Zt),V.envMapRotation=V.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",ie),Ht=new Map,V.programs=Ht,V.programVariants=new Map);let de=Ht.get(Et);if(de!==void 0){if(V.currentProgram===de&&V.lightsStateVersion===Dt)return Du(T,xt),de}else xt.uniforms=tt.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,$,xt),T.onBeforeCompile(xt,P),de=tt.acquireProgram(xt,Et),Ht.set(Et,de),V.uniforms=xt.uniforms;let Ot=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=Q.uniform),Du(T,xt),V.needsLights=Rp(T),V.lightsStateVersion=Dt,V.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.sunLights.value=W.state.sun,Ot.sunLightShadows.value=W.state.sunShadow,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.sunShadowMatrix.value=W.state.sunShadowMatrix,Ot.sunShadowCascade.value=W.state.sunShadowCascade,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Pu(E.state.lightProbeGridArray),V.currentProgram=de,V.uniformsList=null,de}function Ap(T,k,$,V,W){let gt=Xt.get(T),Dt=gt.currentProgram.id+","+V+","+W,xt=gt.programVariants.get(Dt);return xt===void 0?(xt=Dr(T,k,$),gt.programVariants.set(Dt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=V,gt.toneMapping=W),xt}function Lu(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=vr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Du(T,k){let $=Xt.get(T);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Ep(T,k,$,V,W){k.isScene!==!0&&(k=ae),jt.resetTextureUnits();let gt=k.fog,Dt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,xt=Y===null?P.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fe.workingColorSpace,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ht=I.get(V.envMap||Dt,Et),Zt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,de=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ot=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,Ve=!!$.morphAttributes.color,Ie=qn;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=P.toneMapping);let Ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mn=Ce!==void 0?Ce.length:0,Nt=Xt.get(V),Sn=E.state.lights;if(lt===!0&&(Rt===!0||T!==j)){let De=T===j&&V.id===X;Q.setState(V,T,De)}let ve=!1,ls=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Sn.state.version||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==Ht||V.fog===!0&&Nt.fog!==gt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==de||Nt.morphTargets!==Ot||Nt.morphNormals!==le||Nt.morphColors!==Ve||Nt.morphTargetsCount!==mn||Nt.numLightProbeGrids!==Pu(E.state.lightProbeGridArray)?ve=!0:(Nt.outputColorSpace!==xt||Nt.toneMapping!==Ie)&&(ls=!0):(ve=!0,Nt.__version=V.version);let gn=Nt.currentProgram;(ve===!0||ls===!0)&&(gn=ls===!0?Ap(V,k,W,xt,Ie):Dr(V,k,W),R&&V.isNodeMaterial&&R.onUpdateProgram(V,gn,Nt));let Ja=!1,Gi=!1,cs=!1,ge=gn.getUniforms(),cn=Nt.uniforms;if(ht.useProgram(gn.program)&&(Ja=!0,Gi=!0,cs=!0),V.id!==X&&(X=V.id,Gi=!0),Ja||j!==T){ht.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(B,"projectionMatrix",T.projectionMatrix),ge.setValue(B,"viewMatrix",T.matrixWorldInverse);let je=ge.map.cameraPosition;je!==void 0&&je.setValue(B,Qt.setFromMatrixPosition(T.matrixWorld)),Ee.logarithmicDepthBuffer&&ge.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Gi=!0,cs=!0)}if(Nt.needsLights&&(Sn.state.sunShadowMap.length>0&&ge.setValue(B,"sunShadowMap",Sn.state.sunShadowMap,jt),Sn.state.directionalShadowMap.length>0&&ge.setValue(B,"directionalShadowMap",Sn.state.directionalShadowMap,jt),Sn.state.spotShadowMap.length>0&&ge.setValue(B,"spotShadowMap",Sn.state.spotShadowMap,jt),Sn.state.pointShadowMap.length>0&&ge.setValue(B,"pointShadowMap",Sn.state.pointShadowMap,jt)),W.isSkinnedMesh){ge.setOptional(B,W,"bindMatrix"),ge.setOptional(B,W,"bindMatrixInverse");let De=W.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ge.setValue(B,"boneTexture",De.boneTexture,jt))}W.isBatchedMesh&&(ge.setOptional(B,W,"batchingTexture"),ge.setValue(B,"batchingTexture",W._matricesTexture,jt),ge.setOptional(B,W,"batchingIdTexture"),ge.setValue(B,"batchingIdTexture",W._indirectTexture,jt),ge.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&ge.setValue(B,"batchingColorTexture",W._colorsTexture,jt));let jn=$.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&O.update(W,$,gn),(Gi||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,ge.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=P1()),Gi){if(ge.setValue(B,"toneMappingExposure",P.toneMappingExposure),Nt.needsLights&&Cp(cn,cs),gt&&V.fog===!0&&ut.refreshFogUniforms(cn,gt),ut.refreshMaterialUniforms(cn,V,Mt,Gt,E.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let De=_,je=0;for(let ci of E.state.lightProbeGridArray)ci.texture!==null&&(De.textures[je]=ci.texture,De.min[je]=ci.boundingBox.min,De.max[je]=ci.boundingBox.max,De.resolution[je]=ci.resolution,De.intensity[je]=ci.intensity,je++);for(let ci in De)De[ci].length=je;cn.probesSH.value=De.textures,cn.probesMin.value=De.min,cn.probesMax.value=De.max,cn.probesResolution.value=De.resolution,cn.probesIntensity.value=De.intensity}vr.upload(B,Lu(Nt),cn,jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vr.upload(B,Lu(Nt),cn,jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(B,"center",W.center),ge.setValue(B,"modelViewMatrix",W.modelViewMatrix),ge.setValue(B,"normalMatrix",W.normalMatrix),ge.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let De=V.uniformsGroups;for(let je=0,ci=De.length;je<ci;je++){let Uu=De[je];St.update(Uu,gn),St.bind(Uu,gn)}}return gn}function Cp(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Rp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,k,$){let V=Xt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=k,Xt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let $=Xt.get(T);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,$=0){Y=T,D=k,U=$;let V=null,W=!1,gt=!1;if(T){let xt=Xt.get(T);if(xt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(B.FRAMEBUFFER,xt.__webglFramebuffer),at.copy(T.viewport),_t.copy(T.scissor),$t=T.scissorTest,ht.viewport(at),ht.scissor(_t),ht.setScissorTest($t),X=-1;return}else if(xt.__webglFramebuffer===void 0)jt.setupRenderTarget(T);else if(xt.__hasExternalTextures)jt.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(xt.__boundDepthTexture!==Zt){if(Zt!==null&&Xt.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(T)}}let Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(gt=!0);let Ht=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?V=Ht[k][$]:V=Ht[k],W=!0):T.samples>0&&jt.useMultisampledRTT(T)===!1?V=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?V=Ht[$]:V=Ht,at.copy(T.viewport),_t.copy(T.scissor),$t=T.scissorTest}else at.copy(Wt).multiplyScalar(Mt).round(),_t.copy(re).multiplyScalar(Mt).round(),$t=me;if($!==0&&(V=L),ht.bindFramebuffer(B.FRAMEBUFFER,V)&&ht.drawBuffers(T,V),ht.viewport(at),ht.scissor(_t),ht.setScissorTest($t),W){let xt=Xt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,$)}else if(gt){let xt=k;for(let Et=0;Et<T.textures.length;Et++){let Ht=Xt.get(T.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Ht.__webglTexture,$,xt)}}else if(T!==null&&$!==0){let xt=Xt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,$)}X=-1};function Nu(T){let k=Xt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Ee.textureFormatReadable(T.format),k.__typeReadable=Ee.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,$,V,W,gt,Dt,xt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ht=ht.getBoundFramebuffer(B.READ_FRAMEBUFFER);ht.bindFramebuffer(B.READ_FRAMEBUFFER,Et);try{let Zt=T.textures[xt],de=Zt.format,Ot=Zt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xt);let le=Nu(Zt);if(le.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-V&&$>=0&&$<=T.height-W&&B.readPixels(k,$,V,W,ot.convert(de),ot.convert(Ot),gt)}finally{ht.bindFramebuffer(B.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,k,$,V,W,gt,Dt,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(k>=0&&k<=T.width-V&&$>=0&&$<=T.height-W){let Ht=ht.getBoundFramebuffer(B.READ_FRAMEBUFFER);ht.bindFramebuffer(B.READ_FRAMEBUFFER,Et);let Zt=T.textures[xt],de=Zt.format,Ot=Zt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xt);let le=Nu(Zt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ve),B.bufferData(B.PIXEL_PACK_BUFFER,gt.byteLength,B.STREAM_READ),B.readPixels(k,$,V,W,ot.convert(de),ot.convert(Ot),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(B.READ_FRAMEBUFFER,Ht);let Ie=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sf(B,Ie,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ve),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,gt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ve),B.deleteSync(Ie),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,$=0){let V=Math.pow(2,-$),W=Math.floor(T.image.width*V),gt=Math.floor(T.image.height*V),Dt=k!==null?k.x:0,xt=k!==null?k.y:0;jt.setTexture2D(T,0),ht.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Dt,xt,W,gt),ht.unbindTexture()},this.copyTextureToTexture=function(T,k,$=null,V=null,W=0,gt=0){let Dt,xt,Et,Ht,Zt,de,Ot,le,Ve,Ie=T.isCompressedTexture?T.mipmaps[gt]:T.image;if($!==null)Dt=$.max.x-$.min.x,xt=$.max.y-$.min.y,Et=$.isBox3?$.max.z-$.min.z:1,Ht=$.min.x,Zt=$.min.y,de=$.isBox3?$.min.z:0;else{let ge=Math.pow(2,-W);Dt=Math.floor(T.width*ge),xt=Math.floor(T.height*ge),T.isDataArrayTexture?Et=Ie.depth:T.isData3DTexture?Et=Math.floor(Ie.depth*ge):Et=1,Ht=0,Zt=0,de=0}V!==null?(Ot=V.x,le=V.y,Ve=V.z):(Ot=0,le=0,Ve=0);let Ce=ot.convert(k.format),mn=ot.convert(k.type),Nt;k.isData3DTexture?(jt.setTexture3D(k,0),Nt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(jt.setTexture2DArray(k,0),Nt=B.TEXTURE_2D_ARRAY):(jt.setTexture2D(k,0),Nt=B.TEXTURE_2D),ht.activeTexture(B.TEXTURE0),ht.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),ht.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ht.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Sn=ht.getParameter(B.UNPACK_ROW_LENGTH),ve=ht.getParameter(B.UNPACK_IMAGE_HEIGHT),ls=ht.getParameter(B.UNPACK_SKIP_PIXELS),gn=ht.getParameter(B.UNPACK_SKIP_ROWS),Ja=ht.getParameter(B.UNPACK_SKIP_IMAGES);ht.pixelStorei(B.UNPACK_ROW_LENGTH,Ie.width),ht.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ie.height),ht.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),ht.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),ht.pixelStorei(B.UNPACK_SKIP_IMAGES,de);let Gi=T.isDataArrayTexture||T.isData3DTexture,cs=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ge=Xt.get(T),cn=Xt.get(k),jn=Xt.get(ge.__renderTarget),De=Xt.get(cn.__renderTarget);ht.bindFramebuffer(B.READ_FRAMEBUFFER,jn.__webglFramebuffer),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let je=0;je<Et;je++)Gi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,W,de+je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,gt,Ve+je)),B.blitFramebuffer(Ht,Zt,Ht+Dt,Zt+xt,Ot,le,Ot+Dt,le+xt,B.DEPTH_BUFFER_BIT,B.NEAREST);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Xt.has(T)){let ge=Xt.get(T),cn=Xt.get(k);ht.bindFramebuffer(B.READ_FRAMEBUFFER,z),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let jn=0;jn<Et;jn++)Gi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ge.__webglTexture,W,de+jn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,W),cs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,gt,Ve+jn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,gt),W!==0?B.blitFramebuffer(Ht,Zt,Ht+Dt,Zt+xt,Ot,le,Ot+Dt,le+xt,B.COLOR_BUFFER_BIT,B.NEAREST):cs?B.copyTexSubImage3D(Nt,gt,Ot,le,Ve+jn,Ht,Zt,Dt,xt):B.copyTexSubImage2D(Nt,gt,Ot,le,Ht,Zt,Dt,xt);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else cs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Nt,gt,Ot,le,Ve,Dt,xt,Et,Ce,mn,Ie.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,gt,Ot,le,Ve,Ie.width,Ie.height,Et,Ce,Ie.data):B.texSubImage3D(Nt,gt,Ot,le,Ve,Dt,xt,Et,Ce,mn,Ie):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,gt,Ot,le,Dt,xt,Ce,mn,Ie.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,gt,Ot,le,Ie.width,Ie.height,Ce,Ie.data):B.texSubImage2D(B.TEXTURE_2D,gt,Ot,le,Dt,xt,Ce,mn,Ie);ht.pixelStorei(B.UNPACK_ROW_LENGTH,Sn),ht.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),ht.pixelStorei(B.UNPACK_SKIP_PIXELS,ls),ht.pixelStorei(B.UNPACK_SKIP_ROWS,gn),ht.pixelStorei(B.UNPACK_SKIP_IMAGES,Ja),gt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Nt),ht.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?jt.setTextureCube(T,0):T.isData3DTexture?jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?jt.setTexture2DArray(T,0):jt.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){D=0,U=0,Y=null,ht.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}});function Ia(i={}){let t=new Zi({vertexColors:!0,roughness:1,metalness:1,side:i.side||vi}),e=t.userData.u={uSel:{value:0},uGhost:{value:0},uTint:{value:new zt("#8f7dff")},uFace:{value:i.face||null}};return t.envMapIntensity=i.env??.35,t.onBeforeCompile=n=>{Object.assign(n.uniforms,_e,e),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+L1).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp=position;vLn=normal;vC2=col2;vPr=props;vAo=ao;vWp=(modelMatrix*vec4(position,1.)).xyz;vMp=(uInv*vec4(vWp,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>"+D1).replace("#include <color_fragment>","#include <color_fragment>"+N1).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(rough,.06,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <lights_fragment_end>","#include <lights_fragment_end>"+U1).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*emis*vAo;`)},i.face!==void 0&&(t.defines={...t.defines,FACE:""}),t.customProgramCacheKey=()=>"uber"+(i.face!==void 0),t}var ns,_e,L1,D1,N1,U1,F1,su,ac,Sr=Os(()=>{Ln();ns=10,_e={uT:{value:0},uRmin:{value:[]},uRmax:{value:[]},uRlamp:{value:[]},uRcol:{value:[]},uAmb:{value:new zt(.5,.6,.7)},uFP:{value:0},uWater:{value:-99},uFlash:{value:0},uInv:{value:new te}};for(let i=0;i<ns;i++)_e.uRmin.value.push(new F(99,99,99)),_e.uRmax.value.push(new F(99,99,99)),_e.uRlamp.value.push(new F),_e.uRcol.value.push(new zt(0,0,0));L1=`
attribute vec3 col2;attribute vec4 props;attribute float ao;
varying vec3 vLp,vLn,vC2,vWp,vMp;varying vec4 vPr;varying float vAo;uniform mat4 uInv;
`,D1=`
varying vec3 vLp,vLn,vC2,vWp,vMp;varying vec4 vPr;varying float vAo;
uniform float uT,uFP,uWater,uFlash,uSel,uGhost;uniform vec3 uAmb,uTint;uniform mat4 uInv;
uniform vec3 uRmin[${ns}],uRmax[${ns}],uRlamp[${ns}],uRcol[${ns}];
#ifdef FACE
uniform sampler2D uFace;
#endif
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)*7.);p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ln(float d,float w){float a=fwidth(d)*.8;return 1.-smoothstep(w-a,w+a,abs(d));}
float st(float e,float x){float a=fwidth(x)*.8+1e-5;return smoothstep(e-a,e+a,x);}
`,N1=`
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
else if(pat==18.){float s=fract(uv.y/.1);c*=.65+.5*s;c*=1.-.5*(1.-smoothstep(.0,.08,s));}
if(pat!=16.)c*=.9+.14*nz+.07*nf;
#ifdef FACE
{vec2 fu=vec2((vLp.x+.15)/.3,(vLp.y-1.295)/.3);if(vLn.z>.05&&vPr.w>.5&&fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.){vec4 ft=texture2D(uFace,fu);c=mix(c,ft.rgb,ft.a*smoothstep(.05,.3,vLn.z));rough=mix(rough,.32,ft.a*.5);}emis=0.;}
#endif
if(uGhost>0.){if(h1(floor(gl_FragCoord.xy*.5))<uGhost*.45)discard;c=mix(c,uTint,uGhost*.55);}
diffuseColor.rgb=c;
`,U1=`
{vec3 N=geometryNormal;vec3 mp=vMp;vec3 mn=normalize((uInv*vec4(inverseTransformDirection(N,viewMatrix),0.)).xyz);
 vec3 dc=diffuseColor.rgb*(1.-metalnessFactor*.8);float aoV=vAo;vec3 add=vec3(0.);bool in_=false;
 for(int i=0;i<${ns};i++){vec3 a=uRmin[i],b=uRmax[i];vec3 q=mp+mn*.03;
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
}`;F1=new nn(2,2),su=(i,t)=>new Xe({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:i}),ac=class{constructor(t){let e=this.r=new nc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=Ts,e.shadowMap.autoUpdate=!1,e.toneMapping=qn,e.outputColorSpace=gs,this.touch=matchMedia("(pointer:coarse)").matches,this.scale=1,this.cam=new Qe(30,1,.05,120),this.fs=new ee(F1),this.fs.frustumCulled=!1,this.fsS=new gi,this.fsS.add(this.fs),this.fsC=new ws,this.down=su("varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(min(c/8.,vec3(24.)),1.);}",{t:{value:null},p:{value:new ct}}),this.up=su("varying vec2 v;uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(t,v+vec2(-p.x*2.,0.)).rgb+texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v+vec2(0.,-p.y*2.)).rgb+2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(mix(texture2D(b,v).rgb,c/12.,k),1.);}",{t:{value:null},b:{value:null},p:{value:new ct},k:{value:.6}}),this.fin=su(`varying vec2 v;uniform sampler2D t,b1,b2;uniform vec4 foc;uniform float asp,time,bloom,fade,ex,sat,vig,grain;uniform vec3 wash;
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;x=a/b;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);}
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 q=(v-foc.xy)*vec2(asp>1.?asp:1.,asp>1.?1.:1./asp);float d=length(q*vec2(foc.w,1.));float m=smoothstep(foc.z,foc.z+.42,d);
 vec3 s=texture2D(t,v).rgb,a=texture2D(b1,v).rgb,w=texture2D(b2,v).rgb;vec3 c=mix(s,a,smoothstep(0.,.55,m));c=mix(c,w,smoothstep(.5,1.,m)*.75);c+=w*bloom;
 c*=ex;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=mix(c,c*wash*1.32,.3*(1.-l));
 vec2 e=v-.5;c*=1.-vig*smoothstep(.25,.95,length(e*vec2(1.,1.05))*1.25);
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*917.+fract(time)*31.)-.5)*grain;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},foc:{value:new be(.5,.5,.5,1)},asp:{value:1},time:{value:0},bloom:{value:.07},fade:{value:1},ex:{value:1.05},sat:{value:1.08},vig:{value:.55},grain:{value:.035},wash:{value:new zt(.62,.78,.8)}}),this.rts=[]}resize(t,e){this.w=t,this.h=e;let n=Math.min(devicePixelRatio||1,this.touch?2:1.75)*this.scale;this.r.setPixelRatio(1);let s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));this.r.setSize(s,r,!1),this.r.domElement.style.width=t+"px",this.r.domElement.style.height=e+"px",this.rts.forEach(o=>o.dispose()),this.rts=[];let a=(o,l,c=0,u=!1)=>{let f=new en(o,l,{type:Cn,samples:c,depthBuffer:u});return this.rts.push(f),f};this.main=a(s,r,4,!0),this.lv=[],this.ul=[];for(let o=1;o<=5;o++)this.lv.push(a(Math.max(2,s>>o),Math.max(2,r>>o)));for(let o=1;o<=4;o++)this.ul.push(a(Math.max(2,s>>o),Math.max(2,r>>o)));this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.fin.uniforms.asp.value=t/e}blit(t,e){this.fs.material=t,this.r.setRenderTarget(e),this.r.render(this.fsS,this.fsC)}render(t,e){let n=this.r;n.setRenderTarget(this.main),n.render(t,this.cam);let s=this.main;for(let a of this.lv){let o=this.down.uniforms;o.t.value=s.texture,o.p.value.set(.5/a.width,.5/a.height),this.blit(this.down,a),s=a}for(let a=3;a>=0;a--){let o=this.up.uniforms;o.t.value=s.texture,o.b.value=this.lv[a].texture,o.p.value.set(.5/s.width,.5/s.height),o.k.value=a===0?.85:.7,this.blit(this.up,this.ul[a]),s=this.ul[a]}let r=this.fin.uniforms;r.t.value=this.main.texture,r.b1.value=this.ul[0].texture,r.b2.value=this.ul[2].texture,r.time.value=e,this.blit(this.fin,null)}}});function Pa(i,t,e,n,s,r,a,o=[],l={},c=.07){let u=(h,d,p,g)=>{if(d-h<.01||g-p<.01)return;let m=(h+d)/2;t==="x"?i.box(m,r+p,e,d-h,g-p,c,{b:0,grid:.28,no:1,...l}):i.box(e,r+p,m,c,g-p,d-h,{b:0,grid:.28,no:1,...l})},f=n;for(let[h,d,p,g]of[...o].sort((m,x)=>m[0]-x[0]))u(f,h-d/2,0,a),u(h-d/2,h+d/2,0,p),u(h-d/2,h+d/2,g,a),f=h+d/2;u(f,s,0,a)}function La(i,t,e,[n,s,r,a],o,l=Ye,c=.13,u=.06){let f=(h,d,p,g)=>t==="x"?i.box(h,o+d,e,p,g,c,{...l,no:1}):i.box(e,o+d,h,c,g,p,{...l,no:1});f(n-s/2-u/2+.01,r,u,a-r),f(n+s/2+u/2-.01,r,u,a-r),f(n,a-.01,s+u*2,u),r>.01&&f(n,r-u+.01,s+u*2,u)}function Fi(i,t,e,n,s,r,a=.5,o="#4a2416"){i.box(t,e,n,s,r,.035,{c:"#ffffff",c2:o,pat:6,e:a,b:.004,no:1}),i.box(t,e,n,.04,r,.05,{c:o,no:1})}var Ut,Ye,We,Ps,he,O1,q,Ls=Os(()=>{Ln();Ut={narra:"#5b2a18",narra2:"#7a3d22",molave:"#8a6238",dark:"#2c1a12",pine:"#b48a54",black:"#1a1817",brass:"#b98a35",steel:"#8c9296",iron:"#33363a",cream:"#e8dfc8",ivory:"#f1ead9",red:"#8e2a2a",green:"#2f5d50"},Ye={c:Ut.narra,c2:Ut.narra2,pat:16,r:.38},We={c:Ut.brass,m:.9,r:.3},Ps={c:Ut.steel,m:.85,r:.35},he=(i,t,e=.42)=>({c:i,c2:t||i,pat:16,r:e}),O1=(i,t,e,n,s,r)=>i.lathe(t,0,e,[[0,0],[s*.55,0],[s*.75,n*.08],[s*.55,n*.16],[s,n*.5],[s*.7,n*.82],[s*1.25,n*.86],[s*1.25,n],[0,n]],{s:9,no:1,...r}),q={table(i,t=.9,e=.9,n=.74,s=Ye){i.box(0,n-.045,0,t,.045,e,{...s,b:.014}),i.box(0,n-.13,0,t*.86,.085,e*.86,{...s,no:1});for(let r of[-1,1])for(let a of[-1,1])O1(i,r*t*.4,a*e*.4,n-.05,.032,s)},round(i,t=.42,e=.72,n){n?(i.lathe(0,e-.34,0,[[t*1.02,0],[t*1,.1],[t*.99,.33],[t*.97,.345],[0,.345]],{c:n,pat:13,r:.9,s:26}),i.cyl(0,0,0,t*.5,.04,Ye),i.cyl(0,0,0,.04,e-.2,Ye)):(i.cyl(0,e-.035,0,t,.035,{...Ye,s:26,b:.012}),i.lathe(0,0,0,[[t*.6,0],[t*.55,.04],[.06,.09],[.035,.2],[.05,e*.6],[.035,e-.1],[.14,e-.03]],Ye))},chair(i,t={c:"#3a1c10",c2:"#5b2a18",pat:16,r:.35}){i.cyl(0,.43,0,.2,.03,{...t,s:20}),i.cyl(0,.452,0,.155,.012,{c:"#c9a566",c2:"#9a7a44",pat:9,r:.8,no:1});for(let[e,n]of[[-.14,.14],[.14,.14]])i.rod([e,.44,n],[e*1.25,0,n*1.25],.014,t);i.tube([[-.19,0,-.2],[-.155,.44,-.15],[-.17,.7,-.19],[-.1,.9,-.215],[0,.93,-.22],[.1,.9,-.215],[.17,.7,-.19],[.155,.44,-.15],[.19,0,-.2]],.014,{...t,seg:40}),i.tube([[-.1,.47,-.17],[-.1,.66,-.19],[0,.78,-.205],[.1,.66,-.19],[.1,.47,-.17]],.011,{...t,seg:22}),i.tube([[.16,.2,0],[0,.2,.16],[-.16,.2,0],[0,.2,-.16]],.009,{...t,closed:1,seg:24})},stool(i,t="#7c2530"){i.cyl(0,0,0,.17,.03,{...We,s:20}),i.cyl(0,.02,0,.025,.66,We),i.tube([[.15,.25,0],[0,.25,.15],[-.15,.25,0],[0,.25,-.15]],.01,{...We,closed:1,seg:24}),i.lathe(0,.67,0,[[.16,0],[.19,.02],[.19,.06],[.15,.09],[0,.1]],{c:t,r:.35,s:20})},bottle(i,t,e=.28,n=.038){i.lathe(0,0,0,[[0,0],[n,0],[n,e*.58],[n*.35,e*.74],[n*.32,e*.95],[n*.42,e*.96],[n*.42,e],[0,e]],{c:t,r:.1,s:10,no:1}),i.lathe(0,e*.16,0,[[n*1.03,0],[n*1.03,e*.26]],{c:Ut.cream,s:10,pat:15,c2:"#553",no:1})},siphon(i){i.lathe(0,0,0,[[0,0],[.05,0],[.055,.02],[.055,.19],[.03,.235],[.02,.25]],{c:"#4f9fae",r:.06,s:14}),i.lathe(0,.24,0,[[.03,0],[.026,.03],[.018,.05],[.02,.085],[0,.095]],{...Ps,s:12}),i.tube([[0,.3,.01],[0,.315,.05],[0,.29,.075]],.008,Ps),i.rod([0,.33,0],[0,.335,-.07],.007,Ps)},piano(i){let t={c:"#17110f",c2:"#2b1a14",pat:16,r:.16};i.box(0,0,-.14,1.46,1.22,.34,t),i.box(0,1.21,-.13,1.52,.035,.4,t),i.box(0,.6,.12,1.46,.09,.34,t);for(let e of[-.7,.7])i.box(e,0,.22,.07,.62,.09,t),i.box(e,.68,.08,.06,.1,.24,t);i.box(0,.69,.15,1.3,.018,.17,{c:Ut.ivory,r:.25,b:.003,no:1});for(let e=0;e<36;e++)[1,2,4,5,6].includes(e%7)&&i.box(-.63+e*.036,.705,.115,.02,.014,.1,{c:"#0c0b0b",r:.2,b:.002,no:1});for(let e=1;e<36;e++)i.box(-.648+e*.036,.7,.2,.002,.009,.07,{c:"#867c68",b:0,no:1});i.box(0,.98,.045,.6,.02,.05,t),i.at(0,1,.05,0,e=>{e.quad(.34,.24,{c:Ut.cream,c2:"#333",pat:15,r:.9})},1,-.15);for(let e of[-.5,.5])i.at(e,.95,.04,0,n=>{n.tube([[0,0,0],[0,.02,.06],[0,.07,.075]],.008,We),n.cyl(0,.07,.075,.014,.07,{c:Ut.ivory,e:.3}),n.ball(0,.155,.075,[.007,.014,.007],{c:"#ffc46a",e:9})});for(let e of[-.08,0,.08])i.box(e,.05,.05,.04,.012,.09,We)},lampT(i,t="#2f6a58"){i.lathe(0,0,0,[[0,0],[.08,0],[.08,.015],[.03,.035],[.014,.06],[.014,.3]],{...We,s:16}),i.lathe(0,.25,0,[[.13,0],[.115,.06],[.06,.12],[.03,.125]],{c:t,r:.2,s:20,e:.35}),i.ball(0,.27,0,.035,{c:"#ffdf9e",e:8})},pend(i,t=.5,e="#f3dba8",n=.2){i.rod([0,0,0],[0,-t,0],.007,We),i.lathe(0,-t-.12,0,[[n*.35,-.05],[n*.8,-.02],[n,.05],[n*.9,.12],[n*.25,.16],[0,.16]],{c:e,r:.3,s:20,e:1.5,no:1}),i.cyl(0,-t+.02,0,.035,.03,{...We,no:1}),i.cyl(0,-.02,0,.06,.02,{...We,no:1})},bulb(i,t=.4){i.rod([0,0,0],[0,-t,0],.006,{c:"#222"}),i.cyl(0,-t-.05,0,.02,.05,{...We,no:1}),i.ball(0,-t-.085,0,[.038,.05,.038],{c:"#ffd48a",e:9})},desk(i,t=Ye){i.box(0,.74,0,1.3,.045,.68,t);for(let e of[-.47,.47]){i.box(e,.03,0,.34,.71,.62,t);for(let n of[.08,.31,.54])i.box(e,n,.312,.29,.2,.015,{...t,c:Ut.narra2,no:1}),i.ball(e,n+.1,.33,.014,{...We,s:8})}i.box(0,.78,0,.7,.006,.42,{c:"#2f5a48",r:.7,no:1})},safe(i){i.box(0,.05,0,.62,.8,.55,{c:"#2b3b3a",r:.45,b:.03}),i.box(0,.12,.27,.5,.66,.03,{c:"#344847",r:.4,b:.015,no:1}),i.at(0,.47,.3,0,t=>t.lathe(0,0,0,[[.06,0],[.06,.02],[.03,.03],[0,.03]],{...We,s:16,no:1}),1,Math.PI/2);for(let t of[-.24,.24])i.cyl(t,0,.18,.04,.06,{c:Ut.iron,no:1})},phone(i){i.lathe(0,0,0,[[0,0],[.08,0],[.075,.02],[.02,.04],[.017,.2],[.03,.215],[.03,.24],[0,.245]],{c:"#151414",r:.2,s:16,no:1}),i.at(0,.225,.02,0,t=>t.lathe(0,0,0,[[.012,0],[.02,.04],[.038,.065]],{c:"#151414",r:.2,s:12,no:1}),1,1.2)},receiver(i){i.lathe(0,0,0,[[.036,0],[.022,.03],[.014,.06],[.014,.13],[.02,.15],[0,.155]],{c:"#151414",r:.2,s:12,no:1})},paper(i,t=.2,e=.27,n=Ut.cream){i.at(0,.002,0,0,s=>s.quad(t,e,{c:n,c2:"#3b3350",pat:15,r:.9}),1,-Math.PI/2)},sofa(i,t="#7a2f38",e=1.5){i.box(0,.1,0,e,.28,.68,{c:t,r:.8,b:.05}),i.box(0,.3,-.27,e,.5,.18,{c:t,r:.8,b:.07});for(let n of[-1,1])i.box(n*(e/2-.06),.15,.02,.17,.46,.66,{c:t,r:.8,b:.07});for(let n of[-1,1])i.box(n*e*.2,.36,.05,e*.37,.12,.5,{c:t,r:.75,b:.05,no:1});for(let n of[-1,1])for(let s of[-.26,.26])i.cyl(n*e*.44,0,s,.03,.1,{...Ye,no:1})},vanity(i){let t={c:"#caa98a",c2:"#a98461",pat:16,r:.35};i.box(0,.7,0,1.15,.04,.44,t);for(let e of[-.42,.42])i.box(e,0,0,.28,.7,.4,t);i.box(0,.74,-.18,.84,.78,.035,{c:"#8a6a4a",pat:16,r:.4}),i.box(0,.78,-.158,.74,.7,.008,{c:"#9fb4b6",m:1,r:.06,b:0,no:1});for(let e=0;e<5;e++)for(let n of[-.395,.395])i.ball(n,.83+e*.15,-.15,.024,{c:"#ffe0a8",e:7,s:8});i.cyl(-.25,.74,.05,.04,.05,{c:"#d98a9c",r:.3,no:1}),i.cyl(-.14,.74,.1,.02,.07,{c:Ut.brass,m:.8,r:.3,no:1}),i.ball(.22,.78,.06,.045,{c:"#f0d9d0",r:.9})},rack(i,t=["#a33b4a","#2f6a66","#c8a13a","#3b3f6a","#d9c9b8"]){for(let e of[-.55,.55])i.rod([e,0,0],[e,1.55,0],.014,We),i.box(e,0,0,.05,.03,.4,{...We,no:1});i.rod([-.55,1.55,0],[.55,1.55,0],.014,We),t.forEach((e,n)=>{let s=-.42+n*.84/(t.length-1);i.at(s,1.5,0,1.35,r=>r.lathe(0,-1.1,0,[[.17,0],[.13,.35],[.085,.68],[.13,.95],[.05,1.06],[0,1.08]],{c:e,pat:13,r:.7,s:12,no:1}),[1,1,.55])}),i.o(0,0,0,1.1,1.5,.25)},crate(i,t=.5,e=.38,n=.4,s=Ut.pine){i.box(0,0,0,t,e,n,{c:"#3a2a1a",r:.9});for(let r of[-1,1])for(let a=0;a<3;a++)i.box(0,a*e/3+.008,r*(n/2+.004),t+.02,e/3-.02,.018,{c:s,c2:"#8a6238",pat:16,r:.8,no:1});for(let r of[-1,1])for(let a=0;a<3;a++)i.box(r*(t/2+.004),a*e/3+.008,0,.018,e/3-.02,n,{c:s,c2:"#8a6238",pat:16,r:.8,no:1})},barrel(i,t=.75){i.lathe(0,0,0,[[0,0],[.22,0],[.27,t*.3],[.28,t*.5],[.27,t*.7],[.22,t],[.2,t],[.2,t-.03],[0,t-.03]],{c:"#7a5230",c2:"#55371f",pat:5,r:.7,s:20});for(let e of[.14,.8])i.lathe(0,t*e,0,[[.258,-.02],[.258,.02]],{c:Ut.iron,m:.7,r:.5,s:20,no:1})},plant(i,t=1.1,e="#8a4a2e"){i.lathe(0,0,0,[[0,0],[.13,0],[.18,.26],[.2,.27],[.2,.32],[.17,.32],[.16,.28],[0,.28]],{c:e,r:.7,s:16});let n=new nn(.085,1,1,7),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a)+.5;s.setX(a,s.getX(a)*Math.sin(Math.PI*Math.min(1,o*.92+.08))*1.6),s.setY(a,o*(1-.28*o*o)),s.setZ(a,o*o*.55)}n.computeVertexNormals();for(let a=0;a<15;a++){let o=(t-.25)*(.65+.35*(a*37%10)/10);i.at(0,.27,0,a*2.4,l=>l.geo(n,{c:a%3?"#3e7a4a":"#5c9a54",r:.55}),[1.1,o,o*(.6+a%4*.2)])}let r=n.clone();r.index.array.reverse();for(let a=0;a<15;a++){let o=(t-.25)*(.65+.35*(a*37%10)/10);i.at(0,.27,0,a*2.4,l=>l.geo(r,{c:"#2c5c3a",r:.6}),[1.1,o,o*(.6+a%4*.2)])}},rug(i,t,e,n,s){i.box(0,0,0,t,.012,e,{c:n,c2:s,pat:12,b:.003,no:1,grid:.25});for(let r of[-1,1])i.box(0,.001,r*(e/2-.04),t-.02,.013,.05,{c:s,r:1,b:.002,no:1})},pic(i,t,e,n,s,r=Ut.brass){i.box(0,-e/2,0,t+.07,e+.07,.03,{c:r,r:.4,m:r===Ut.brass?.6:0,b:.012,no:1}),i.box(0,-e/2+.035,.015,t,e,.006,{c:n,c2:s,pat:10,b:0,no:1})},cabinet(i,t=.9,e=1.7,n=.4,s=Ye){i.box(0,.08,0,t,e-.08,n,s),i.box(0,e,0,t+.08,.05,n+.05,s);for(let r of[-1,1]){i.box(r*t/4,.14,n/2,t/2-.05,e-.24,.018,{...s,c:Ut.narra2,no:1}),i.ball(r*.05,e*.52,n/2+.025,.014,{...We,s:8});for(let a of[-1,1])i.cyl(r*(t/2-.06),0,a*(n/2-.06),.035,.09,{...s,no:1})}},shelf(i,t=.9,e=1.7,n=.3,s=4,r=Ye,a="books"){for(let l of[-1,1])i.box(l*(t/2-.015),0,0,.03,e,n,{...r,no:1});i.box(0,0,-n/2+.01,t,e,.02,{...r,no:1}),i.o(0,0,0,t,e,n);for(let l=0;l<=s;l++)i.box(0,l*(e-.03)/s,0,t-.03,.028,n,{...r,no:1});let o=["#7a2b2b","#2f5146","#37466b","#b98a45","#57443a","#8a6b8a","#c9bfa6"];for(let l=0;l<s;l++){let c=-t/2+.05,u=l*7;for(;c<t/2-.08;){let f=(u*73+11)%17/17,h=l*(e-.03)/s+.028;if(a==="books"){let d=.025+f*.03,p=e/s*(.5+f*.3);u*31%9>0&&i.box(c+d/2,h,.02,d,p,n*.6,{c:o[u*5%7],r:.7,b:.004,no:1}),c+=d+.003}else a==="bottles"?(i.at(c+.03,h,.01,0,d=>q.bottle(d,["#3d6b3a","#7a4a1c","#8fa9a0","#5b2020","#26443a"][u*3%5],.2+f*.1)),c+=.085):a==="reels"?(i.at(c+.07,h+.14,0,0,d=>d.lathe(0,0,0,[[0,0],[.13,0],[.13,.03],[0,.03]],{...Ps,s:20,no:1}),1,Math.PI/2,.12*(f-.5)),c+=.075):(i.lathe(c+.06,h,0,[[0,0],[.05,0],[.06,.05+f*.05],[.04,.1+f*.06],[0,.1+f*.06]],{c:["#c9b48a","#4f7d8a","#a8553a","#dfe3dc"][u*3%4],r:.4,s:10,no:1}),c+=.15);u++}}},bed(i,t="#dfe2da",e="#4d7a78",n=.95){let s={...Ye};i.box(0,.2,0,n,.12,1.9,s),i.box(0,.3,0,n-.04,.17,1.84,{c:t,r:.9,b:.05,no:1}),i.box(0,.315,.22,n+.01,.175,1.35,{c:e,c2:t,pat:12,r:.95,b:.05,no:1,grid:.3}),i.box(0,.45,-.7,n*.66,.1,.32,{c:"#f2efe6",r:.9,b:.045,no:1}),i.box(0,.1,-.95,n+.04,.95,.05,s),i.box(0,.1,.95,n+.04,.5,.05,s);for(let r of[-1,1])for(let a of[-1,1])i.lathe(r*(n/2),0,a*.95,[[.03,0],[.035,.2],[.03,a<0?1.05:.6],[.045,a<0?1.1:.65],[0,a<0?1.16:.7]],{...s,s:10,no:1})},net(i,t=.95){let e={c:"#bcd0c0",r:.9,no:1};for(let n of[-1,1])for(let s of[-1,1])i.rod([n*t/2,.6,s*.95],[n*t/2,2,s*.95],.012,{...Ye});for(let n of[[[-t/2,2,-.95],[t/2,2,-.95]],[[-t/2,2,.95],[t/2,2,.95]],[[-t/2,2,-.95],[-t/2,2,.95]],[[t/2,2,-.95],[t/2,2,.95]]])i.rod(n[0],n[1],.01,{...Ye});i.tube([[-t/2,1.99,.95],[-t/4,1.84,.97],[0,1.9,.96],[t/4,1.84,.97],[t/2,1.99,.95]],.03,e)},stove(i){i.box(0,0,0,1.15,.72,.6,{c:"#9a8f7e",c2:"#7c7264",pat:7,r:.95,b:.03}),i.box(0,.72,0,1.22,.05,.66,{c:"#b5aa96",r:.9});for(let t of[-.3,.28])i.lathe(t,.77,.03,[[.14,0],[.17,.09],[.13,.1],[.11,.04],[0,.03]],{c:"#a3532f",r:.8,s:14,no:1}),i.ball(t,.8,.03,[.1,.02,.1],{c:"#ff6a24",e:2.5,s:8});i.lathe(-.3,.87,.03,[[0,0],[.1,0],[.15,.09],[.145,.16],[.155,.17],[.13,.17],[0,.15]],{c:"#2a2827",r:.5,m:.4,s:16,no:1}),i.at(.28,.87,.03,.4,t=>{t.lathe(0,0,0,[[0,0],[.1,0],[.12,.06],[.09,.15],[.03,.17],[.02,.2],[0,.2]],{...Ps,s:14,no:1}),t.tube([[.1,.06,0],[.17,.1,0],[.2,.17,0]],.014,Ps),t.tube([[-.07,.15,0],[-.08,.24,0],[.08,.24,0],[.07,.15,0]],.008,Ps)})},jar(i,t=.55,e="#7d3f28"){i.lathe(0,0,0,[[0,0],[.13,0],[.24,t*.35],[.25,t*.55],[.13,t*.85],[.15,t],[.12,t],[0,t*.9]],{c:e,c2:"#5a2c1c",pat:10,r:.55,s:20})},sink(i){i.box(0,0,0,.9,.78,.5,{c:"#cfd6d0",c2:"#7fa6a0",pat:3,r:.4}),i.box(0,.78,0,.96,.05,.55,{c:"#e9ebe4",r:.25}),i.box(0,.815,.02,.6,.02,.34,{c:"#9fa9a6",r:.3,no:1}),i.tube([[0,.82,-.2],[0,1.06,-.2],[0,1.1,-.12],[0,1.03,-.06]],.014,We)},radio(i){i.box(0,0,0,.42,.5,.24,{...Ye,b:.05}),i.box(0,.24,.118,.28,.2,.012,{c:"#c8a96a",c2:"#8a6a3a",pat:9,no:1}),i.box(0,.12,.12,.2,.06,.01,{c:"#ffce7a",e:1.6,no:1});for(let t of[-.1,0,.1])i.ball(t,.07,.125,.016,{...We,s:8})},gram(i){i.box(0,0,0,.4,.2,.4,{...Ye,b:.02}),i.cyl(0,.2,.02,.15,.012,{c:"#141212",r:.25,s:24,no:1}),i.cyl(0,.212,.02,.05,.003,{c:Ut.red,s:16,no:1}),i.at(-.1,.25,-.16,.5,t=>t.lathe(0,0,0,[[.018,0],[.025,.15],[.06,.32],[.15,.47],[.26,.55]],{...We,s:18,no:1}),1,.6),i.at(-.1,.25,-.16,.5,t=>t.lathe(0,0,0,[[.25,.55],[.14,.465],[.05,.315]],{c:"#8f2f2a",r:.4,s:18,no:1}),1,.6)},fan(i,t=.35,e=.6){i.rod([0,0,0],[0,-t,0],.014,{c:Ut.iron}),i.cyl(0,-t-.08,0,.07,.1,{...We,no:1});for(let n=0;n<4;n++)i.at(0,-t-.04,0,n*Math.PI/2+.3,s=>s.box(e/2+.05,0,0,e,.01,.12,{...Ye,no:1}),1,0,0)},candle(i,t=.14,e=1){i.lathe(0,0,0,[[0,0],[.055,0],[.06,.015],[.02,.015],[.018,.03]],{...We,s:14,no:1}),i.cyl(0,.02,0,.013,t,{c:"#f2e9d0",r:.5,e:e?.5:0,no:1,s:10}),e&&i.ball(0,t+.05,0,[.009,.024,.009],{c:"#ffb850",e:12,s:8})},oil(i,t){i.lathe(0,0,0,[[0,0],[.06,0],[.05,.02],[.02,.04],[.055,.08],[.055,.11],[.025,.13]],{...We,s:16,no:1}),i.lathe(0,.13,0,[[.026,0],[.045,.05],[.022,.12],[.02,.19]],{c:"#cfe0dd",r:.05,s:14,e:t?1.2:.05,no:1})},clock(i,t=.32){i.at(0,0,0,0,e=>{e.lathe(0,0,0,[[0,0],[t,0],[t*1.02,.03],[t*.9,.06],[t*.86,.035],[0,.035]],{...Ye,c:"#2b1710",s:32,no:1}),e.lathe(0,.036,0,[[t*.86,0],[0,0]],{c:"#f3ecd8",r:.5,s:32,e:.25,no:1});for(let n=0;n<12;n++){let s=n*Math.PI/6,r=n%3?.05:.09;e.at(Math.sin(s)*t*.7,.038,Math.cos(s)*t*.7,s,a=>a.box(0,0,0,n%3?.014:.026,.004,r,{c:"#17110d",b:0,no:1}))}},1,Math.PI/2)},stairs(i,t,e,n,s,r=Ye){for(let a=0;a<e;a++)i.box(0,a*n,-a*s,t,n,s+.02,{...r,b:.008,no:a%3})},rail(i,t,e=.85,n=Ye){i.box(0,e,0,t,.05,.07,n),i.box(0,.05,0,t,.04,.05,{...n,no:1});let s=Math.round(t/.14);for(let r=0;r<=s;r++)i.lathe(-t/2+.03+r*(t-.06)/s,.08,0,[[.014,0],[.02,.1],[.012,.2],[.024,.4],[.012,.62],[.016,e-.08]],{...n,s:7,no:1})},bench(i,t=1.2,e=Ye){i.box(0,.4,0,t,.05,.34,e);for(let n of[-1,1])i.box(n*(t/2-.08),0,0,.05,.4,.3,e)},seat(i,t="#7d2630"){i.box(0,.36,.02,.46,.1,.42,{c:t,r:.85,b:.04}),i.at(0,.4,-.17,0,e=>e.box(0,0,0,.46,.56,.09,{c:t,r:.85,b:.04}),1,-.14);for(let e of[-.25,.25])i.box(e,0,0,.035,.62,.36,{...Ye,b:.01})},bucket(i,t="#8a9296"){i.lathe(0,0,0,[[0,0],[.1,0],[.13,.22],[.138,.225],[.125,.225],[.12,.2],[0,.19]],{c:t,m:.5,r:.4,s:16})},iron(i){i.box(0,0,0,.11,.02,.2,{c:Ut.iron,m:.6,r:.35,no:1}),i.box(0,.02,0,.1,.075,.18,{c:"#2a2a2c",m:.5,r:.5,b:.02,no:1}),i.tube([[0,.09,-.07],[0,.17,-.06],[0,.17,.05],[0,.09,.06]],.011,{c:"#2a2a2c",m:.5}),i.rod([0,.17,-.045],[0,.17,.035],.017,{c:Ut.narra})},boots(i,t="#2a1a12"){for(let e of[-.07,.07])i.ball(e,.04,.05,[.045,.045,.1],{c:t,r:.3}),i.lathe(e,.03,-.02,[[.05,0],[.046,.1],[.055,.26],[.045,.26],[0,.24]],{c:t,r:.3,s:12,no:1}),i.ball(e,.28,-.02,[.045,.03,.045],{c:Ut.cream,c2:"#333",pat:15,r:.9,s:8})},book(i,t="#4a2a1e",e){if(e)for(let n of[-1,1])i.box(n*.11,0,0,.21,.015,.28,{c:t,no:1}),i.at(n*.105,.018,0,0,s=>s.quad(.2,.26,{c:Ut.cream,c2:"#3b3350",pat:15,r:.9}),1,-Math.PI/2);else i.box(0,0,0,.2,.04,.28,{c:t,r:.6,b:.006,no:1})},bag(i,t="#6a4a2c"){i.box(0,0,0,.5,.32,.18,{c:t,r:.6,b:.04}),i.tube([[-.09,.31,0],[-.07,.38,0],[.07,.38,0],[.09,.31,0]],.012,{c:t});for(let e of[-.15,.15])i.box(e,0,0,.03,.325,.187,{c:"#3a2818",no:1})}}});var Ua={};ks(Ua,{build:()=>H1,rooms:()=>z1,state:()=>G1});function H1(i,t){let e=t.core;i.shell("salon",{floor:{c:"#b8452f",c2:"#ead9b5",pat:2,r:.35},wall:{c:"#1f5a56",c2:"#2c7a70",pat:4},dado:{h:.95,c:"#4a2214",c2:"#6b351f",pat:5,r:.4},rH:[[-1.55,2.5,0,2.3]],frontH:[[-2,1.1,0,2.2]],extL:1,ceil:"#d8c9a0"}),i.shell("bar",{floor:{c:"#b8452f",c2:"#ead9b5",pat:2,r:.35},wall:{c:"#7d2f2b",c2:"#9a4034",pat:4},dado:{h:.95,c:"#4a2214",c2:"#6b351f",pat:5,r:.4},l:!1,frontH:[[1.4,1.2,.9,2.1]],ceil:"#d8c9a0",rW:{c:"#7d2f2b"},rH:[]}),i.shell("alley",{floor:{c:"#6a6f6b",c2:"#4d5350",pat:7,r:.55},wall:{c:"#a3988a",c2:"#7c6f60",pat:7},l:!1,extR:1,noFront:1,ceil:"#333a3c"}),i.shell("office",{floor:{c:"#6a3a20",c2:"#8a5230",pat:1,r:.35},wall:{c:"#8b8f62",c2:"#a7a878",pat:4},dado:{h:.8,c:"#55301c",c2:"#6f4226",pat:5,r:.45},extL:1,backH:[[-3.1,.9,.9,2.2]],frontH:[[-2.2,1.6,.8,2.2]],rH:[[-.75,.85,0,2.05]]}),i.shell("dressing",{floor:{c:"#7a4a2c",c2:"#96623c",pat:1,r:.4},wall:{c:"#c98f86",c2:"#dfb0a2",pat:4},l:!1,extR:1,rH:[[-1.7,1,.85,2.1]],frontH:[[2,1.6,.8,2.2]]}),e.box(-2.1,0,-2.75,3.9,.18,1.45,{c:"#5b2a18",c2:"#7a3d22",pat:1,r:.25,grid:.25}),e.box(-2.1,.02,-2.02,3.9,.14,.02,{c:"#c9973c",m:.6,r:.35,no:1}),e.at(-3.2,.18,-3,0,h=>q.piano(h)),e.at(-3.1,.18,-2.25,3.1,h=>{h.box(0,.42,0,.6,.07,.3,{c:"#7a2230",r:.6,b:.03});for(let d of[-.24,.24])h.box(d,0,0,.05,.42,.26,he("#17110f"))});for(let[h,d]of[[-4,1],[-.1,-1]])e.box(h+d*.2,0,-3.42,.5,2.7,.08,{c:"#a3232f",pat:13,r:.9,no:1});e.box(-2.05,2.35,-3.42,4,.42,.1,{c:"#8a1c28",pat:13,r:.9,no:1}),e.at(-1.55,.18,-2.35,0,h=>{h.cyl(0,0,0,.14,.025,{c:Ut.iron,m:.6,r:.4}),h.rod([0,0,0],[0,1.32,0],.012,{c:Ut.steel,m:.9,r:.3}),h.lathe(0,1.32,0,[[.03,0],[.055,.03],[.055,.12],[.03,.15],[0,.155]],{c:Ut.steel,m:.9,r:.25,s:14})}),e.at(-.65,.18,-3,-.4,h=>{h.lathe(0,0,0,[[0,0],[.3,0],[.3,.34],[0,.34]],{c:"#c8402f",r:.3,s:24}),h.at(.3,.55,.1,0,d=>d.lathe(0,0,0,[[0,0],[.2,.015],[0,.03]],{c:Ut.brass,m:.9,r:.25,s:20}),1,.2),h.rod([.3,0,.1],[.3,.55,.1],.01,{c:Ut.steel,m:.8})});for(let[h,d]of[[-3.25,-.95],[-1.3,-.62]])e.at(h,0,d,0,p=>{q.round(p,.4,.72,"#e9e2d0"),p.at(.08,.725,.05,0,g=>q.lampT(g,"#a8402f"),.62),p.at(-.15,.725,.1,0,g=>g.lathe(0,0,0,[[.03,0],[.005,.01],[.005,.07],[.045,.1],[.04,.15]],{c:"#cfe0dd",r:.05,s:12,no:1}))}),e.at(h-.55,0,d-.1,1.4,p=>q.chair(p)),e.at(h+.52,0,d+.15,-1.9,p=>q.chair(p));e.at(-2.05,Mn,-2.55,0,h=>q.pend(h,.3,"#ffd79a",.26)),e.at(-.3,0,-3.2,0,h=>q.plant(h,1.5,"#2f6a66")),i.clock(-4.06,2.28,-1.55,Math.PI/2,.36),e.box(2.16,0,-1.9,.44,1,2.5,{c:"#4a2012",c2:"#6b3019",pat:5,r:.3}),e.box(2.1,1,-1.9,.64,.055,2.62,{c:"#5b2a18",c2:"#7a3d22",pat:16,r:.15,b:.02}),e.tube([[1.84,.2,-3.1],[1.84,.2,-.7]],.018,{c:Ut.brass,m:.9,r:.25,seg:6});for(let h of[-2.9,-2.4,-1.6,-1])e.at(1.5,0,h,0,d=>q.stool(d));let n=2.77;e.box(n-.06,.95,-1.9,.1,.06,2.7,he("#4a2012"));for(let h of[1.28,1.56])for(let d=0;d<2;d++)e.box(n-.1,h-.28,-2.95+d*2.1,.16,.02,.55,he("#4a2012"));e.box(n-.02,1.1,-1.9,.03,1.42,2.5,{c:"#8fa5a3",m:1,r:.08,b:0,no:1});for(let[h,d,p]of[[-3.17,1.5,.08],[-.63,1.5,.08]])e.box(n-.04,1.06,h,.08,d,p,he("#b98a35"));e.box(n-.04,2.5,-1.9,.1,.1,2.66,he("#b98a35")),i.mirrorAt(n-.045,1.81,-1.9,-Math.PI/2,2.44,1.38);for(let h=0;h<2;h++)for(let d=0;d<6;d++)e.at(n-.1,1.02+h*.28,-3.17+d%3*.15+(d>2?2.1:0)+.05,0,p=>q.bottle(p,["#3d6b3a","#7a4a1c","#8fa9a0","#5b2020","#26443a","#b98a35"][(d*5+h)%6],.24));for(let[h,d]of[[2,-1.4],[2.05,-2.55]])e.at(h,1.055,d,0,p=>p.lathe(0,0,0,[[0,0],[.032,0],[.036,.1],[.033,.1],[.028,.01],[0,.01]],{c:"#d8e4de",r:.05,s:12,no:1}));e.at(1.4,Mn,-1.9,0,h=>q.pend(h,.55,"#ffcf8a",.18)),e.at(4,0,-2.9,0,h=>q.crate(h)),e.at(3.95,.4,-2.95,.2,h=>q.crate(h,.46,.34,.36)),e.at(3.2,0,-3.1,0,h=>q.barrel(h)),e.at(3.15,0,-.7,0,h=>q.bucket(h)),e.tube([[2.95,0,-2.3],[2.95,2.5,-2.3],[2.95,2.9,-2.2]],.045,{c:"#5a4a3a",r:.7}),e.at(2.9,2.35,-1.2,Math.PI/2,h=>{h.tube([[0,0,0],[0,.12,.15],[0,.1,.28]],.014,{c:Ut.iron,m:.6}),h.lathe(0,0,.28,[[.13,0],[.06,.07],[.02,.1]],{c:"#2f5a50",r:.4,s:16}),h.ball(0,0,.28,.035,{c:"#cfe9ee",e:7})}),e.at(-2.2,we,-2.35,0,h=>q.desk(h)),e.at(-2.2,we,-2.95,0,h=>q.chair(h)),e.at(-.85,we,-3.1,0,h=>q.safe(h)),e.at(-3.75,we,-1.7,Math.PI/2,h=>q.shelf(h,1.3,1.75,.3,4)),e.at(-2.2,we,-1.5,0,h=>q.rug(h,2.4,1.6,"#7a2f2a","#d3a45a")),e.at(-2.72,we+.785,-2.4,0,h=>q.lampT(h)),e.at(-1.55,we+1.75,-3.46,0,h=>q.pic(h,.6,.44,"#b9a06a","#5f6f5a")),Fi(e,-3.1,we+.9,-3.53,.9,1.3,.22),e.at(-2.2,we+Mn,-2,0,h=>q.fan(h)),e.at(-.65,we,-1.95,-1.2,h=>q.sofa(h,"#5d4a2c",1.1)),e.at(2.05,we,-3.2,0,h=>q.vanity(h)),e.at(2.05,we,-2.6,Math.PI,h=>q.chair(h)),e.at(.75,we,-3.1,0,h=>q.rack(h)),e.at(3.5,we,-3,0,h=>q.sofa(h,"#a85a6a",1.15)),e.at(2.1,we,-1.5,0,h=>q.rug(h,2.6,1.5,"#b06a5a","#ecd3b0")),e.at(4,we,-.5,0,h=>q.plant(h,1,"#d9c9a8"));for(let[h,d,p]of[[3.2,1.7,"#d8c08a"],[3.7,1.85,"#c88a7a"]])e.at(h,we+d,-3.46,0,g=>q.pic(g,.3,.42,p,"#6a4a5a","#3a1c10"));e.at(1.9,we+Mn,-1.9,0,h=>q.bulb(h,.5)),t.right.box(4.38,we+.85,-1.95,.035,1.25,.48,{c:"#fff",c2:"#4a2416",pat:6,e:.25,b:.004,no:1}),i.evd("clock",-4,2.28,-1.55,h=>h.box(0,-.04,0,.01,.08,.01,{c:"#2b1710"}),{d:2.4,az:.95,el:.05,cy:0}),i.evd("siphon",-1.55,we,-1.55,h=>h.at(0,.055,0,.7,d=>q.siphon(d),1,0,Math.PI/2),{d:1.9}),i.evd("phone",-1.78,we+.785,-2.3,h=>{q.phone(h),h.at(.14,.035,.1,.9,d=>q.receiver(d),1,Math.PI/2),h.tube([[.02,.02,0],[.08,.01,.06],[.12,.03,.1]],.006,{c:"#111"})},{d:1.7}),i.evd("cigarette",-2.3,we+.785,-2.12,h=>{h.lathe(0,0,0,[[0,0],[.07,0],[.08,.03],[.07,.03],[.06,.01],[0,.01]],{c:"#c9d2cc",r:.1,s:16}),h.rod([-.02,.02,.01],[.07,.038,.02],.008,{c:"#f4ece0"}),h.rod([.05,.034,.018],[.072,.0385,.0203],.0085,{c:"#b3152a"})},{d:1.3}),i.evd("letter",-2.62,we+.79,-2.15,h=>h.at(0,0,0,.2,d=>q.paper(d,.22,.3)),{d:1.4,el:.7}),i.evd("keys",-3.55,.18+.71,-2.84,h=>{h.box(0,0,0,.03,.004,.045,{c:"#6b0f14",r:.2}),h.box(.04,0,.01,.02,.004,.03,{c:"#8a1a1e",r:.2})},{d:1.3,el:.6,cy:0}),i.evd("ice",3.5,0,-1.35,h=>{h.box(0,.32,0,.7,.05,.46,{c:"#4f7d8a",r:.6}),h.box(0,.37,0,.5,.3,.34,{c:"#d9ecec",r:.05,b:.03}),h.box(0,.36,-.21,.7,.24,.03,{c:"#4f7d8a",r:.6});for(let d of[-.37,.37])h.at(d,.2,0,0,p=>p.lathe(0,-.02,0,[[0,0],[.2,0],[.2,.04],[0,.04]],{c:"#4a2a1a",s:18}),1,0,Math.PI/2);h.at(.16,.68,.08,.3,d=>q.paper(d,.16,.12,"#e8c9c0"))},{d:2,cy:.5});let s=(h,d,p,g,m,x,v=.08)=>i.facade(h,d,v,p,g,m,{b:x===r?0:.012,no:1,...x}),r={c:"#d8cba6",c2:"#b9a77c",pat:10,r:.9},a={c:"#1f5a56",r:.5},o=we+Mn+.25,l=-4.2,c=4.4,u=.12;for(let[h,d]of[[l,-2.6],[-1.5,u],[u,.8],[2.05,2.85]])s((h+d)/2,0,d-h,Mn,.12,r);s(-2.05,2.2,1.1,.7,.12,r),s(1.42,0,1.25,.9,.12,r),s(1.42,2.1,1.25,.8,.12,r),s(3.62,2.35,1.55,.55,.12,r),s(4.33,0,.14,2.35,.12,r);for(let[h,d]of[[l,-3],[-1.4,u],[u,1.2],[2.8,c]])s((h+d)/2,Mn,d-h,o-Mn,.12,r);for(let h of[-2.2,2])s(h,Mn,1.6,.95,.12,r),s(h,we+2.2,1.6,.9,.12,r),s(h,we+.8,1.6,1.4,.04,{c:"#ffc27c",c2:"#3a1c10",pat:6,e:.8}),s(h,we+.74,1.75,.07,.2,a);for(let h of[-4.05,-3.15,-1.25,0,.25,1.05,2.95,4.25])s(h,we+.1,.09,o-we-.1,.2,a);for(let[h,d]of[[l,u],[u,c]])s((h+d)/2,Mn-.05,d-h,.12,.26,{c:"#c9973c",m:.5,r:.35}),s((h+d)/2,o-.02,d-h,.16,.3,a),s((h+d)/2,2.35,d-h-.2,.1,1,{c:"#a3232f",c2:"#8a1c28",r:.6},.55);s(-2.05,0,1.06,2.2,.05,{c:"#5b2a18",c2:"#7a3d22",pat:5,r:.3}),s(-2.05,1,.6,.9,.07,{c:"#ffcf8a",e:1.2}),s(1.42,.9,1.25,1.2,.04,{c:"#ffc27a",e:.9}),s(3.6,0,1.4,2.3,.03,{c:"#2b3b3a",c2:"#1d2a2a",pat:8,r:.6});let f=t.top;f.box(.12,o,-Dn/2,8.8,.14,Dn+.3,{c:"#6a6f6b",c2:"#565b58",pat:11,r:.8,grid:.5});for(let h of[-4.2,4.44])f.box(h,o+.1,-Dn/2,.12,.3,Dn+.2,r);f.box(.12,o+.1,.05,8.8,.3,.12,r),i.sign?.(f,.12,o+.45,-.25)}var Mn,Dn,we,z1,G1,ru=Os(()=>{Ls();Mn=2.9,Dn=3.5,we=Mn+.14,z1=[{id:"salon",name:"the salon",b:[-4.1,0,-Dn,4.2,Mn,Dn],light:"#ffb565",int:2.5,lamp:[2.3,2.2,1.9],spots:[[2.5,2.3,.1],[1.3,2.9,.4],[3.3,2.9,-.3],[.6,1.9,.5],[2.9,1.2,0]],own:{celia:[2.35,1.45,.2],arturo:[1.05,1.62,2.6]}},{id:"bar",name:"the bar",b:[.17,0,-Dn,2.6,Mn,Dn],light:"#ffa95c",int:2.3,lamp:[1.2,2.2,1.7],spots:[[.55,2.9,.3],[.5,2.2,.5],[.5,.8,.6],[1.3,3.1,0]],own:{ignacio:[1.02,1.9,Math.PI/2-.25,0],arturo:[1,1.1,1.2],ben:[2.28,2.95,-1.9]}},{id:"alley",name:"the alley",b:[2.84,0,-Dn,1.5,Mn,Dn],light:"#7fb2c4",int:1.5,lamp:[.75,2.5,1.2],spots:[[.75,2.3,0],[.8,3.05,-.2],[.7,1.5,.2]]},{id:"office",name:"the office",b:[-4.1,we,-Dn,3.9,Mn,Dn],light:"#ffc27a",int:2.3,lamp:[1.9,2.1,1.5],spots:[[2.5,2.4,-.3],[1.2,2.75,.4],[3.1,1.4,-.6],[3,2.9,-.3]],own:{hilario:[1.85,.72,0]}},{id:"dressing",name:"the dressing room",b:[-.13,we,-Dn,4.47,Mn,Dn],light:"#ffc9a0",int:2.2,lamp:[2.1,2.1,1.6],spots:[[2.2,2.4,0],[1.2,2.6,.3],[3.2,2.5,-.3],[2.9,1.4,0]]}];G1=(i,t)=>i.setClock(i.def.mins[t])});var ep={};ks(ep,{TITLE:()=>q1,bulbs:()=>Ns,rain:()=>Er,sign:()=>Y1});function Y1(i,t,e,n){let o=["SMALL","HOURS"];Ns.length=0,o.forEach((c,u)=>{let f=e+(1-u)*1.8699999999999999+.25,h=5*1.16+4*.42;[...c].forEach((d,p)=>{let g=t-h/2+p*1.5799999999999998;for(let m of X1[d]){let x=V1[m].map(([M,N])=>new F(g+M*1.16,f+N*1.45,n)),v;if(W1.has(d))v=new Ji(x,d==="O","catmullrom",.5);else{v=new cr;for(let M=1;M<x.length;M++)v.add(new lr(x[M-1],x[M]))}let A=v.getLength(),_=Math.round(A/.05),C=v.getSpacedPoints(_);for(let M=1;M<C.length;M++){let N=C[M-1],P=C[M],S=N.distanceTo(P),R=Math.atan2(P.y-N.y,P.x-N.x);i.at((N.x+P.x)/2,(N.y+P.y)/2,n,0,L=>{L.box(0,-.125,0,S+.05,.25,.16,{c:"#7d1f26",r:.5,b:0,no:1}),L.box(0,-.15,-.02,S+.05,.3,.14,{c:"#c9973c",m:.5,r:.4,b:0,no:1})},1,0,R)}let E=Math.max(2,Math.round(A/.2));v.getSpacedPoints(E).forEach((M,N)=>{d==="O"&&N===E||Ns.push([M.x,M.y,n+.11,u*5+p])})}})});let l=2*1.45+1.1;for(let c of[-3.7,-1.9,0,1.9,3.7])i.rod([t+c,e-.4,n-.2],[t+c,e+l,n-.2],.035,{c:"#39413f",r:.6}),i.rod([t+c,e-.4,n-1.5],[t+c,e+l*.8,n-.2],.028,{c:"#39413f",r:.6});for(let c of[.12,1.45+.47,l-.25])i.rod([t-3.9,e+c,n-.2],[t+3.9,e+c,n-.2],.035,{c:"#39413f",r:.6})}function Er(i,t=700,e={}){let n=i.bb,s=new Float32Array(t*6),r=new Float32Array(t*2),a=n.min.x-3,o=n.max.x-n.min.x+6;for(let f=0;f<t;f++){let h=a+Math.random()*o,d=(e.z0??.3)+Math.random()*(e.zd??5),p=Math.random();s.set([h,p,d,h,p,d],f*6),r[f*2]=0,r[f*2+1]=1}let l=new Ze;l.setAttribute("position",new tn(s,3)),l.setAttribute("e",new tn(r,1));let c=new Xe({transparent:!0,depthWrite:!1,uniforms:{t:_e.uT,y0:{value:n.min.y-.4},h:{value:13},a:{value:e.a??.3}},vertexShader:"attribute float e;uniform float t,y0,h;varying float v;void main(){vec3 p=position;float y=fract(p.y-t*(1.1+.3*fract(p.x*7.)));p.y=y0+y*h+e*.34;p.x+=e*.05;v=e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float v;uniform float a;void main(){gl_FragColor=vec4(.62,.8,.85,a*(1.-v*.7));}"}),u=new jr(l,c);return u.frustumCulled=!1,i.root.add(u),u}var V1,W1,X1,Ns,q1,uc=Os(()=>{Ln();Sr();ru();V1={S:[[1,.82],[.72,1],[.28,1],[0,.82],[.06,.62],[.5,.5],[.94,.38],[1,.18],[.72,0],[.28,0],[0,.18]],M:[[0,0],[0,1],[.5,.42],[1,1],[1,0]],A:[[0,0],[.5,1],[1,0]],A2:[[.2,.3],[.8,.3]],L:[[0,1],[0,0],[.9,0]],H:[[0,0],[0,1]],H2:[[1,0],[1,1]],H3:[[0,.36],[1,.36]],U:[[0,1],[0,.24],[.2,.03],[.5,0],[.8,.03],[1,.24],[1,1]],R:[[0,0],[0,1],[.62,1],[.96,.88],[.96,.6],[.62,.47],[0,.47]],R2:[[.5,.47],[1,0]],O:[[.5,0],[.15,.06],[0,.3],[0,.7],[.15,.94],[.5,1],[.85,.94],[1,.7],[1,.3],[.85,.06]]},W1=new Set(["S","O","U"]),X1={S:["S"],M:["M"],A:["A","A2"],L:["L"],H:["H","H2","H3"],O:["O"],U:["U"],R:["R","R2"]},Ns=[];q1={...Ua,id:0,mins:[724],state:i=>i.setClock(724),night(i){i.key.intensity=150,i.key.color.set("#8fb6c9"),i.bb.max.y+=3.6;let t=new Di(.052,8,6),e=new Xn({color:"#ffffff",toneMapped:!1}),n=new vs(t,e,Ns.length),s=new te,r=new zt;Ns.forEach((u,f)=>{n.setMatrixAt(f,s.makeTranslation(u[0],u[1],u[2])),n.setColorAt(f,r.setRGB(6,3.6,1.5))}),n.frustumCulled=!1,i.root.add(n);let a=u=>u,o=7;i.tick.push(u=>{for(let f=0;f<Ns.length;f++){let h=Ns[f],d=u*9-h[3]*1.1,p=d<0?.03:d<1.4?Math.sin(d*60)>.2?1:.15:1,g=h[3]===o?Math.sin(u*17)*Math.sin(u*5.3)>-.55?1:.18:1,m=p*g*(.93+.07*Math.sin(u*8+f));n.setColorAt(f,r.setRGB(5*m+.05,2.3*m+.03,.7*m+.02))}n.instanceColor.needsUpdate=!0});let l=new Ms("#ffb45e",60,14,1.8);l.position.set(.1,8.2,2.2),i.root.add(l),Er(i,900),i.onSet=()=>{};let c=i.clear.bind(i);i.clear=()=>{i.key.color.set("#ffdcae"),i.clear=c,n.dispose(),c()}}}});Ln();Ln();Ln();var rc=class extends gi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new yi;t.deleteAttribute("uv");let e=new Zi({side:fn}),n=new Zi,s=new Ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ee(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new vs(t,n,6),o=new hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ee(t,Mr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ee(t,Mr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ee(t,Mr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new ee(t,Mr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new ee(t,Mr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new ee(t,Mr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Mr(i){return new da({color:0,emissive:16777215,emissiveIntensity:i})}Ln();var Ra=class i extends ee{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new zt(e.color):new zt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Tn,f=new F,h=new F,d=new F,p=new te,g=new F(0,0,-1),m=new be,x=new F,v=new F,A=new be,_=new te,C=new en(r,a,{samples:c,type:Cn}),E=new Xe({name:l.name!==void 0?l.name:"unspecified",uniforms:Kl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=C.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=_,this.material=E,this.onBeforeRender=function(y,M,N){let P=this.getReflectionCamera(N);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(N.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),x.subVectors(h,d),x.dot(f)>0===!0&&this.forceUpdate===!1)return;x.reflect(f).negate(),x.add(h),p.extractRotation(N.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(d),v.subVectors(h,g),v.reflect(f).negate(),v.add(h),P.position.copy(x),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(f),P.lookAt(v),P.far=N.far,P.updateMatrixWorld(),P.projectionMatrix.copy(N.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(P.projectionMatrix),_.multiply(P.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(P.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let R=P.projectionMatrix;P.isOrthographicCamera?(A.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],A.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],A.z=-N.far,A.w=1):(A.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],A.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],A.z=-1,A.w=(1+R.elements[10])/R.elements[14]),m.multiplyScalar(2/m.dot(A)),R.elements[2]=m.x,R.elements[6]=m.y,P.isOrthographicCamera?(R.elements[10]=m.z-o,R.elements[14]=m.w-1):(R.elements[10]=m.z+1-o,R.elements[14]=m.w),n.visible=!1;let L=y.getRenderTarget(),z=y.xr.enabled,H=y.shadowMap.autoUpdate;y.xr.enabled=!1,y.shadowMap.autoUpdate=!1,y.setRenderTarget(C),y.state.buffers.depth.setMask(!0),y.autoClear===!1&&y.clear(),y.render(M,P),y.xr.enabled=z,y.shadowMap.autoUpdate=H,y.setRenderTarget(L);let D=N.viewport;D!==void 0&&y.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=()=>{super.dispose(),C.dispose(),n.material.dispose()},this.getReflectionCamera=function(y){let M=this._reflectionCameras.get(y);return M===void 0&&(M=y.clone(),this._reflectionCameras.set(y,M)),M}}};Ra.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};Sr();Ln();var Xf={},is=i=>Xf[i]||(Xf[i]=new zt(i)),Hw=new te,oc=new F,lc=new F,Yf=new Kt,wn=class{constructor(){this.p=[],this.n=[],this.c=[],this.c2=[],this.pr=[],this.ao=[],this.ix=[],this.st=[new te],this.occ=[],this.track=!1}get m(){return this.st[this.st.length-1]}at(t,e,n,s=0,r,a=1,o=0,l=0){let c=new te().compose(new F(t,e,n),new On().setFromEuler(new Wn(o,s,l,"YXZ")),typeof a=="number"?new F(a,a,a):new F(...a));return this.st.push(new te().multiplyMatrices(this.m,c)),r(this),this.st.pop(),this}put(t,e,n,s={}){let r=this.p.length/3,a=is(s.c||"#888"),o=is(s.c2||s.c||"#888"),l=this.m;Yf.getNormalMatrix(l);for(let c=0;c<t.length;c+=3)oc.set(t[c],t[c+1],t[c+2]).applyMatrix4(l),lc.set(e[c],e[c+1],e[c+2]).applyMatrix3(Yf).normalize(),this.p.push(oc.x,oc.y,oc.z),this.n.push(lc.x,lc.y,lc.z),this.c.push(a.r,a.g,a.b),this.c2.push(o.r,o.g,o.b),this.pr.push(s.r??.62,s.m??0,s.pat??0,s.e??0),this.ao.push(s.ao??1);for(let c of n)this.ix.push(r+c)}geo(t,e){let n=t.attributes.position.array,s=t.attributes.normal.array,r=t.index?t.index.array:[...Array(n.length/3).keys()];return this.put(n,s,r,e),this}box(t,e,n,s,r,a,o={}){let l=Math.min(o.b??.012,s/2.01,r/2.01,a/2.01),c=[],u=[],f=[],h=s/2,d=r/2,p=a/2,g=e+d,m=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],x=o.grid||0;for(let v of m){let A=v[0]?0:v[1]?1:2,_=v[A],C=(A+1)%3,E=(A+2)%3,y=[h,d,p],M=x?Math.max(1,Math.ceil(y[C]*2/x)):1,N=x?Math.max(1,Math.ceil(y[E]*2/x)):1,P=c.length/3;for(let S=0;S<=M;S++)for(let R=0;R<=N;R++){let L=[0,0,0];L[A]=_*y[A],L[C]=(S/M*2-1)*(y[C]-l),L[E]=(R/N*2-1)*(y[E]-l),c.push(t+L[0],g+L[1],n+L[2]),u.push(...v)}for(let S=0;S<M;S++)for(let R=0;R<N;R++){let L=P+S*(N+1)+R,z=L+N+1;_>0?f.push(L,z,L+1,z,z+1,L+1):f.push(L,L+1,z,z,L+1,z+1)}}if(l>.001){let v=[h,d,p];for(let A=0;A<3;A++){let _=(A+1)%3,C=(A+2)%3;for(let E of[1,-1])for(let y of[1,-1]){let M=c.length/3;for(let N of[1,-1]){let P=[0,0,0],S=[0,0,0],R=[0,0,0],L=[0,0,0];P[A]=S[A]=N*(v[A]-l),P[_]=E*v[_],P[C]=y*(v[C]-l),S[_]=E*(v[_]-l),S[C]=y*v[C],R[_]=E*.9,R[C]=y*.44,L[_]=E*.44,L[C]=y*.9,c.push(t+P[0],g+P[1],n+P[2],t+S[0],g+S[1],n+S[2]),u.push(...R,...L)}E*y>0?f.push(M,M+1,M+2,M+2,M+1,M+3):f.push(M,M+2,M+1,M+2,M+3,M+1)}}for(let A of[1,-1])for(let _ of[1,-1])for(let C of[1,-1]){let E=c.length/3,y=[A/1.732,_/1.732,C/1.732];c.push(t+A*h,g+_*(d-l),n+C*(p-l),t+A*(h-l),g+_*d,n+C*(p-l),t+A*(h-l),g+_*(d-l),n+C*p),u.push(...y,...y,...y),A*_*C>0?f.push(E,E+1,E+2):f.push(E,E+2,E+1)}}return this.put(c,u,f,o),this.track&&!o.no&&this.o(t,e,n,s,r,a),this}o(t,e,n,s,r,a){let o=new bn(new F(t-s/2,e,n-a/2),new F(t+s/2,e+r,n+a/2)).applyMatrix4(this.m);return this.occ.push(o),this}lathe(t,e,n,s,r={}){let a=r.s||18,o=[],l=[],c=[];for(let u=0;u<s.length;u++){let f=s[Math.max(0,u-1)],h=s[Math.min(s.length-1,u+1)],d=h[1]-f[1],p=f[0]-h[0],g=Math.hypot(d,p)||1;d/=g,p/=g;for(let m=0;m<=a;m++){let x=m/a*(r.arc||Math.PI*2),v=Math.sin(x),A=Math.cos(x);o.push(t+v*s[u][0],e+s[u][1],n+A*s[u][0]),l.push(v*d,p,A*d)}}for(let u=0;u<s.length-1;u++)for(let f=0;f<a;f++){let h=u*(a+1)+f,d=h+a+1;c.push(h,h+1,d,h+1,d+1,d)}if(this.put(o,l,c,r),this.track&&!r.no){let u=0,f=0;for(let h of s)u=Math.max(u,h[0]),f=Math.max(f,h[1]);this.o(t,e,n,u*1.7,f,u*1.7)}return this}cyl(t,e,n,s,r,a={}){let o=Math.min(a.b??.008,s*.4,r*.4),l=a.r2??s;return this.lathe(t,e,n,[[0,0],[s-o,0],[s-o,0],[s,o],[s,o],[l,r-o],[l,r-o],[l-o,r],[l-o,r],[0,r]],a)}ball(t,e,n,s,r={}){let a=new Di(1,r.s||14,(r.s||14)*.7|0),o=Array.isArray(s)?s:[s,s,s];return this.at(t,e,n,0,l=>l.geo(a,r),o)}tube(t,e,n={}){let s=new ua(new Ji(t.map(r=>new F(...r)),!!n.closed,"catmullrom",n.tn??.5),n.seg||t.length*5,e,n.s||7,!!n.closed);return this.geo(s,n)}rod(t,e,n,s={}){let r=new F(...t),a=new F(...e),o=a.clone().sub(r),l=o.length(),c=new On().setFromUnitVectors(new F(0,1,0),o.divideScalar(l));return this.st.push(this.m.clone().multiply(new te().compose(r,c,new F(1,1,1)))),this.cyl(0,0,0,n,l,{s:8,b:.001,no:1,...s}),this.st.pop(),this}shape(t,e,n={}){let s=new ha(t,{depth:e,bevelEnabled:!!n.bv,bevelSize:n.bv||0,bevelThickness:n.bv||0,bevelSegments:2,curveSegments:n.cs||10});return this.geo(s,n)}quad(t,e,n={}){return this.put([-t/2,-e/2,0,t/2,-e/2,0,t/2,e/2,0,-t/2,e/2,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,2,0,2,3],n),this}shade(t){let e=this.p,n=this.n,s=t||this.occ;for(let r=0;r<e.length;r+=3){let a=n[r],o=n[r+1],l=n[r+2],c=e[r]+a*.04,u=e[r+1]+o*.04,f=e[r+2]+l*.04,h=1;for(let d of s){let p=d.min,g=d.max;if(c<p.x-.5||c>g.x+.5||f<p.z-.5||f>g.z+.5||u<p.y-.5||u>g.y+.5)continue;let m=Math.min(Math.max(c,p.x),g.x),x=Math.min(Math.max(u,p.y),g.y),v=Math.min(Math.max(f,p.z),g.z),A=m-c,_=x-u,C=v-f,E=Math.hypot(A,_,C);if(E<1e-5){(o>.9||Math.abs(l)>.9||Math.abs(a)>.9)&&o>.9&&e[r+1]<p.y+.06&&(h*=.5);continue}let y=(p.x+g.x)/2-c,M=(p.y+g.y)/2-u,N=(p.z+g.z)/2-f,P=Math.hypot(y,M,N),S=Math.max(0,(y*a+M*o+N*l)/P),R=Math.max(0,1-E/.5);h*=1-.62*R*R*Math.min(1,S*1.5)*Math.min(1,(g.y-p.y)*2.5)}this.ao[r/3]*=Math.max(.18,h)}return this}build(){let t=new Ze,e=(n,s)=>new tn(new Float32Array(n),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("col2",e(this.c2,3)),t.setAttribute("props",e(this.pr,4)),t.setAttribute("ao",e(this.ao,1)),t.setIndex(this.p.length/3>65535?new ys(this.ix,1):new xs(this.ix,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};Ls();Ln();Sr();var Jf={hilario:{skin:"#a06b45",hair:"#1b1a1a",top:"#e4e0d4",bot:"#d9d4c6",acc:"#8b1f2b",light:"#f4f1e8",mo:"thick"},celia:{skin:"#c08a60",hair:"#17110f",top:"#0f6b66",bot:"#0d5f5c",acc:"#d8a83e",light:"#f6ead8",lips:"#b3152a",fem:1,shadow:"#3f8f88"},arturo:{skin:"#9a6641",hair:"#141212",top:"#23252e",bot:"#1f2129",acc:"#101114",light:"#eceae2",mo:"thin"},ben:{skin:"#855433",hair:"#191412",top:"#e9e4d4",bot:"#2c2f36",acc:"#4a2a1c",light:"#f2efe6"},ignacio:{skin:"#a97650",hair:"#6d675f",top:"#7b7a5e",bot:"#6d6c53",acc:"#3c2f20",light:"#ebe5d2",mo:"grey"},milagros:{skin:"#9c6a46",hair:"#77716b",top:"#54405f",bot:"#3a2c47",acc:"#c8b48a",light:"#e9dfc6",fem:1},rivas:{skin:"#96623e",hair:"#8c8881",top:"#b39a68",bot:"#a48b5b",acc:"#3a2415",light:"#d9a93e",mo:"white"},fidel:{skin:"#a8744c",hair:"#15110f",top:"#d9dcd6",bot:"#6a5a44",acc:"#2b2622",light:"#f0ece0"},luz:{skin:"#8e5a38",hair:"#120e0d",top:"#c9743a",bot:"#a63d3a",acc:"#e7dcc0",light:"#f1e7d2",fem:1},violeta:{skin:"#b98660",hair:"#3a2018",top:"#8d6aa0",bot:"#7c5a90",acc:"#d9c27a",light:"#f0e6da",fem:1,lips:"#a3233a",shadow:"#6a5a8a"},arnaiz:{skin:"#a26d48",hair:"#201c1b",top:"#5b3a30",bot:"#54352c",acc:"#c9a24a",hat:"#4a2d25",light:"#efe8d8",mo:"thick"},leandro:{skin:"#a5714a",hair:"#1b1512",top:"#8fa3a0",bot:"#3b3a3f",acc:"#5d3a22",light:"#e9e4d6",mo:"stub"},alma:{skin:"#c8956b",hair:"#140f0e",top:"#d98d9c",bot:"#cf7f90",acc:"#e0bb62",light:"#f5dfe0",fem:1,lips:"#b81d33",shadow:"#8a5a7a"},gorio:{skin:"#85522f",hair:"#15110f",top:"#3f5d78",bot:"#33485c",acc:"#22303d",hat:"#3a4650",light:"#c9a24a",mo:"stub"},perla:{skin:"#a06d47",hair:"#16100f",top:"#a3262e",bot:"#8f2028",acc:"#d9b04a",light:"#f4ead4",fem:1,lips:"#a8343a"},julian:{skin:"#a8764f",hair:"#4b4641",top:"#eadfc2",bot:"#23252b",acc:"#c7b27e",light:"#e5c46a",mo:"thick"},ramon:{skin:"#b07e56",hair:"#14110f",top:"#5a6f86",bot:"#516478",acc:"#22272e",light:"#edeae0",mo:"thin"},beatriz:{skin:"#c9986f",hair:"#1a1210",top:"#c7a13c",bot:"#b9922f",acc:"#5d2f6a",light:"#f5ecd6",fem:1,lips:"#9d2034",shadow:"#7a6a3a"},lucas:{skin:"#8a5836",hair:"#16110f",top:"#e9e9e4",bot:"#e1e1dc",acc:"#1f2a44",hat:"#eceae4",light:"#d8ac44",mo:"stub"},pilar:{skin:"#a8754f",hair:"#222",top:"#e6e2d8",bot:"#ded9cd",acc:"#6b4a2a",hat:"#2c3550",light:"#f4f1ea",fem:1},mariano:{skin:"#8e5b38",hair:"#4a4540",top:"#9a8a66",bot:"#5a5040",acc:"#3a281a",light:"#d8caa4",mo:"grey"},isidro:{skin:"#87542f",hair:"#14100e",top:"#4f7a5a",bot:"#4b4436",acc:"#7a2a24",hat:"#cfae68",light:"#d8caa4"},severo:{skin:"#b4835c",hair:"#1a1614",top:"#ece3ca",bot:"#1d1f26",acc:"#cdbb8c",light:"#d6ad4a",mo:"thin"},charing:{skin:"#935f3c",hair:"#5d5750",top:"#3f6f86",bot:"#7a3a4a",acc:"#dfd3b4",light:"#eee4cc",fem:1},remy:{skin:"#a06c46",hair:"#14100e",top:"#e4d9c0",bot:"#e0d4ba",acc:"#b3302c",light:"#f2ead8",fem:1},santo:{skin:"#b98a62",hair:"#3a2416",top:"#2f6a4c",bot:"#6a3f24",acc:"#c9a040",hat:"#c9a25a",light:"#e2bd55",mo:"thick"},remedios:{skin:"#a06c46",hair:"#14100e",top:"#5f7f78",bot:"#56746e",acc:"#3a2a1e",light:"#efe6d2",fem:1},tomas:{skin:"#93603c",hair:"#15110f",top:"#8a8a66",bot:"#7d7d5b",acc:"#3a2415",light:"#d6ac46",mo:"thin"},severo2:{skin:"#b08058",hair:"#b9b4aa",top:"#ece3ca",bot:"#1d1f26",acc:"#cdbb8c",light:"#d6ad4a",mo:"white"},isidro2:{skin:"#83522f",hair:"#9a958c",top:"#b9b3a2",bot:"#a49e8d",acc:"#5a5346",light:"#d8caa4"}},qf={hilario:1.012,celia:.964,arturo:1.036,ben:1,ignacio:.976,milagros:.94,rivas:1.024,fidel:1.012,luz:.904,violeta:.964,arnaiz:1,leandro:1.12,alma:.904,gorio:.988,perla:.952,julian:1.024,ramon:1.024,beatriz:.976,lucas:1.06,pilar:.952,mariano:1,isidro:1.036,severo:1.024,charing:.904,remy:.663,santo:1.072,remedios:.952,tomas:1.048,severo2:1.012,isidro2:1.018},$f={},Na=async(i,t="")=>$f[i]||($f[i]=fetch(`${t}figs/${i}.bin`).then(e=>{if(!e.ok)throw Error("figure "+i);return e.arrayBuffer()}).then(e=>k1(i,e)));function k1(i,t){let e=new DataView(t),n=e.getUint32(0,!0),s=e.getUint32(4,!0),r=new Uint16Array(t,8,n*3),a=new Uint16Array(t,8+n*6,s),o=8+n*6+s*2,l=new Int8Array(t,o,n*3),c=new Uint8Array(t,o+n*3,n),u=Jf[i],f=new Float32Array(n*3),h=new Float32Array(n*3),d=new Float32Array(n*3),p=new Float32Array(n*3),g=new Float32Array(n*4),m=new Float32Array(n),x=[u.skin,u.top,u.bot,u.acc,u.hat||u.acc,u.light,"#3a2116"].map(is),v=is(u.hair),A=[.5,.62,.66,.5,.6,.6,.3];for(let C=0;C<n;C++){let E=c[C]&7,y=c[C]>>3,M=y&&E===1?v:x[E];for(let P=0;P<3;P++)f[C*3+P]=r[C*3+P]/65535*2.2-.6,h[C*3+P]=l[C*3+P]/127;f[C*3+1]+=.5,d[C*3]=p[C*3]=M.r,d[C*3+1]=p[C*3+1]=M.g,d[C*3+2]=p[C*3+2]=M.b,g[C*4]=y&&E===1?.42:A[E],g[C*4+2]=16,g[C*4+3]=y&&E===0?1:0;let N=f[C*3+1];m[C]=Math.min(1,.55+.45*Math.min(1,Math.max(0,N+.05)*2.2))*(N>.2?1-.4*Math.min(1,Math.max(0,-h[C*3+1]-.3)*1.6):1)*(!y&&N>1.2&&N<1.34&&Math.hypot(f[C*3],f[C*3+2])<.1?.7:1)}let _=new Ze;for(let[C,E,y]of[["position",f,3],["normal",h,3],["color",d,3],["col2",p,3],["props",g,4],["ao",m,1]])_.setAttribute(C,new tn(E,y));return _.setIndex(new tn(a,1)),_.computeBoundingSphere(),_.computeBoundingBox(),_}function B1(i,t,e="calm",n=0){let s=Jf[t],r=i.getContext("2d"),a=i.width;r.clearRect(0,0,a,a);let o=v=>(v+.15)/.3*a,l=v=>a-(v+.18)/.3*a,c=a/.3,u=(v,A,_,C,E)=>{let y=r.createRadialGradient(o(v),l(A),0,o(v),l(A),_*c);y.addColorStop(0,C),y.addColorStop(1,C+"00"),r.globalAlpha=E,r.fillStyle=y,r.fillRect(0,0,a,a),r.globalAlpha=1},f=(v,A,_,C=1)=>{r.globalAlpha=C,r.strokeStyle=_,r.lineWidth=A*c,r.lineCap=r.lineJoin="round",r.beginPath(),r.moveTo(o(v[0][0]),l(v[0][1]));for(let E=1;E<v.length-1;E++){let y=v[E],M=v[E+1],N=E===v.length-2;r.quadraticCurveTo(o(y[0]),l(y[1]),o(N?M[0]:(y[0]+M[0])/2),l(N?M[1]:(y[1]+M[1])/2))}v.length===2&&r.lineTo(o(v[1][0]),l(v[1][1])),r.stroke(),r.globalAlpha=1};for(let v of[-1,1])u(v*.068,-.04,.034,"#b8402c",s.fem?.5:.3),u(v*.046,.012,.032,s.shadow||"#3a1a10",s.fem?.6:.32);u(0,-.035,.02,"#a5402a",.3);let h={calm:[.002,0,6e-4,.95],worry:[.008,-.004,-.003,1.08],anger:[-.01,.004,-.002,.82],sly:[-.002,.004,.004,.72],sad:[.01,-.006,-.005,.86],shock:[.01,.008,-.002,1.3],dead:[0,0,-.002,0]}[e]||[0,0,0,1],d=h[3]*(1-n);for(let v of[-1,1]){let A=v*.046,_=.009,C=.021,E=.0125*d;if(d>.15){r.beginPath(),r.moveTo(o(A-C),l(_-.001)),r.quadraticCurveTo(o(A),l(_+E*1.75),o(A+C),l(_+.001)),r.quadraticCurveTo(o(A),l(_-E*1.35),o(A-C),l(_-.001)),r.fillStyle="#efe6d6",r.fill(),r.save(),r.clip();let N=A+(e==="sly"?.005:0),P=_+(e==="sad"?-.002:5e-4);r.fillStyle="#2a140b",r.beginPath(),r.arc(o(N),l(P),.0098*c,0,7),r.fill(),r.fillStyle="#5b2f17",r.beginPath(),r.arc(o(N),l(P-.002),.0062*c,0,7),r.fill(),r.fillStyle="#080504",r.beginPath(),r.arc(o(N),l(P),.0048*c,0,7),r.fill(),r.fillStyle="#fffaf0",r.beginPath(),r.arc(o(N-.0035),l(P+.004),.0021*c,0,7),r.fill(),r.restore()}let y=d>.15?_+E*.88:_-.004;f([[A-v*C*1.02,_],[A,y+(d>.15?E*.1:-.003)],[A+v*C*(s.fem?1.3:1.05),_+(s.fem?.006:.001)]],s.fem?.0052:.0036,"#150c08"),d>.15&&f([[A-C*.8,_-E*.5],[A,_-E*.85],[A+C*.8,_-E*.5]],.0013,"#4a2415",.7);let M=.047+h[1]*.4;f([[v*.02,M+h[0]],[v*.046,M+.0115],[v*.079,M-.004-h[0]*.5]],s.fem?.0042:s.brow||.0078,s.hair==="#e9e6df"?"#c9c4ba":s.hair,.95)}let p=s.lips||"#8a3d2c",g=-.079,m=h[2];s.fem?(r.fillStyle=p,r.beginPath(),r.moveTo(o(-.03),l(g+m)),r.quadraticCurveTo(o(-.012),l(g+.016),o(0),l(g+.009)),r.quadraticCurveTo(o(.012),l(g+.016),o(.03),l(g+m)),r.quadraticCurveTo(o(0),l(g-.024),o(-.03),l(g+m)),r.globalAlpha=s.lips?.95:.6,r.fill(),r.globalAlpha=1):u(0,g-.006,.024,p,.55),f([[-.029,g+m],[0,g-.001-m*.3],[.029,g+m*(e==="sly"?2.4:1)]],.0026,"#2a0f0a",.85);let x={thick:s.hair,thin:"#141010",grey:"#77716a",white:"#d8d4ca"}[s.mo];if(s.mo==="thin")for(let v of[-1,1])f([[v*.004,-.057],[v*.018,-.058],[v*.034,-.067]],.0036,x);else if(x)for(let v of[-1,1])f([[v*.003,-.055],[v*.02,-.056],[v*.04,-.071]],.0115,x,.96),f([[v*.02,-.057],[v*.04,-.072],[v*.047,-.07]],.005,x);s.mo==="stub"&&u(0,-.1,.07,"#2a201c",.3),s.tear&&f([[.052,-.008],[.055,-.03],[.053,-.045]],.002,"#dfeef2",.8)}var Da={g:null};function cc(i,t){let e=document.createElement("canvas");e.width=e.height=512;let n=new $i(e);n.colorSpace=dn,n.anisotropy=4;let s=Ia({face:n,env:.5}),r=new ee(t,s);r.castShadow=!0,r.receiveShadow=!0;let a=new vn;if(a.add(r),r.scale.setScalar(qf[i]),a.userData={k:i,mesh:r,m:s,mood:null,eye:1.55*qf[i]},!Da.g){let l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),u=c.createRadialGradient(32,32,8,32,32,32);u.addColorStop(0,"rgba(0,0,0,.75)"),u.addColorStop(.6,"rgba(0,0,0,.35)"),u.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=u,c.fillRect(0,0,64,64),Da.g=new nn(1.05,1.05).rotateX(-Math.PI/2),Da.m=new Xn({map:new $i(l),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}let o=new ee(Da.g,Da.m);return o.position.y=-.058,o.renderOrder=1,a.add(o),a.userData.sh=o,a.userData.face=(l,c=0)=>{let u=l+(c>.5?1:0);a.userData.mood!==u&&(a.userData.mood=u,B1(e,i,l,c>.5?1:0),n.needsUpdate=!0)},a.userData.face("calm"),a}var Ds=i=>i<.5?4*i*i*i:1-(2-2*i)**3/2,Tr=(i,t,e)=>i+(t-i)*e,ai=(i,t,e)=>Math.min(e,Math.max(t,i)),hc=class{constructor(t){this.G=new ac(t);let e=this.S=new gi;e.background=new zt("#0b1517"),e.environment=new br(this.G.r).fromScene(new rc,.04).texture,e.environmentIntensity=.2;let n=this.key=new pa("#ffdcae",900,0,.46,.75,2);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-4e-4,n.shadow.normalBias=.03,n.shadow.camera.near=4,n.shadow.camera.far=40,e.add(n,n.target),this.rim=new Ss("#6fa9bd",.9),this.rim.position.set(-6,7,-7),e.add(this.rim),this.mat=Ia({}),this.root=new vn,e.add(this.root),this.tg=new F,this.o={az:-.35,el:.2,d:16,tx:0,ty:3,tz:0},this.w={...this.o},this.fp=null,this.figs={},this.an=[],this.t=0,this.ins={b:0,t:0},this.lastShadow=0,this.q={k:1},this.bench(),this.free=!0,_e.uAmb.value.set("#16262c")}bench(){let t=new wn,e=this.benchG=new vn;t.box(0,-.06,0,6,.06,3.4,{c:"#4a2a1a",c2:"#6b4026",pat:1,r:.45,b:.02,grid:.4}),t.at(-1.55,0,-.5,.5,a=>{for(let o=0;o<5;o++)a.at(o*.09-.2,.02,o%2*.05,1.5+o*.06,l=>{l.rod([0,0,-.1],[0,0,.06],.016,{...he("#a8743c"),b:.004,s:10}),l.rod([0,0,.06],[0,0,.2],.006,{c:Ut.steel,m:.9,r:.3})})});for(let[a,o,l]of[[1.35,-.75,"#2f6f6a"],[1.5,-.6,"#a8323a"],[1.62,-.8,"#d2a13a"],[1.42,-.95,"#e6dfcf"]])t.cyl(a,0,o,.055,.085,{c:"#cfd4cf",r:.25,s:16}),t.cyl(a,.08,o,.047,.008,{c:l,r:.3,s:16,no:1});t.lathe(1.75,0,-.35,[[0,0],[.07,0],[.08,.17],[.07,.17],[.06,.02]],{c:"#4f7d8a",r:.3,s:16});for(let a=0;a<6;a++)t.rod([1.75,.03,-.35],[1.75+Math.sin(a*1.1)*.07,.34+.03*(a%3),-.35+Math.cos(a*1.1)*.07],.006,{c:["#b98a45","#7a2b2b","#2f5146"][a%3]});t.at(-1.5,0,.55,.3,a=>{a.box(0,0,0,.36,.012,.26,{c:"#2f5a50",r:.9}),a.rod([-.14,.018,.05],[.16,.018,-.04],.005,{c:Ut.brass,m:.8})}),t.shade();let n=new ee(t.build(),this.mat);n.receiveShadow=!0,e.add(n),e.scale.setScalar(5.2),e.position.y=-.42,this.S.add(e);let s=this.win=new Xe({depthWrite:!1,toneMapped:!1,uniforms:{t:_e.uT,fl:_e.uFlash},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float t,fl;float h(float n){return fract(sin(n)*43758.5);}
void main(){vec2 p=v;vec2 g=fract(p*vec2(4.,3.));float mull=step(.035,g.x)*step(g.x,.965)*step(.03,g.y)*step(g.y,.97);vec3 c=mix(vec3(.018,.05,.06),vec3(.05,.13,.15),p.y);
for(int i=0;i<7;i++){float f=float(i);vec2 q=vec2(h(f*3.1),h(f*7.7)*.55+.08);float d=length((p-q)*vec2(1.9,1.));c+=mix(vec3(1.,.55,.2),vec3(.5,.8,.8),h(f))*.09*smoothstep(.09+.05*h(f+2.),0.,d);}
for(int i=0;i<3;i++){float s=26.+float(i)*17.;float id=floor(p.x*s);float y=fract(p.y*1.3+t*(.22+.5*h(id+float(i)*9.))+h(id));c+=vec3(.05,.09,.1)*smoothstep(.86,1.,y)*step(.62,h(id*1.7));}
c+=fl*vec3(.5,.65,.8);c*=mull;float e=smoothstep(0.,.06,v.x)*smoothstep(1.,.94,v.x)*smoothstep(0.,.06,v.y)*smoothstep(1.,.94,v.y);gl_FragColor=vec4(c*e+vec3(.006,.011,.012),1.);}`}),r=this.winM=new ee(new nn(34,20),s);r.position.set(0,9,-15),this.S.add(r)}clear(){this.an=[];for(let t of Object.values(this.figs))this.S.remove(t),t.userData.m.dispose(),t.userData.m.userData.u.uFace.value.dispose();this.figs={},this.root.traverse(t=>{t.geometry?.dispose(),t.dispose?.()}),this.root.clear(),this.mirror=null,this.ev={},this.def=null,this.fp=null,_e.uInv.value.identity(),this.root.rotation.set(0,0,0)}async set(t,e){this.clear(),this.def=t;let n=this,s=this.K={core:new wn,L:new wn,R:new wn,left:new wn,right:new wn,fp:new wn,top:new wn};for(let f of Object.values(s))f.track=!0;s.L.track=s.R.track=s.fp.track=s.top.track=s.left.track=s.right.track=!1,this.sw={},this.ev={},this.hands=[],this.tick=[],this.bb=new bn,this.glass=[];for(let f=0;f<ns;f++)_e.uRmin.value[f].set(99,99,99),_e.uRmax.value[f].set(99,99,99),_e.uRcol.value[f].setRGB(0,0,0);t.rooms.forEach((f,h)=>{f.i=h;let[d,p,g,m,x,v]=f.b;_e.uRmin.value[h].set(d,p,g),_e.uRmax.value[h].set(d+m,p+x,g+v);let A=f.lamp||[m/2,x-.6,v/2];_e.uRlamp.value[h].set(d+A[0],p+A[1],g+A[2]),f.col=is(f.light||"#ffc98a").clone().multiplyScalar(f.int??2.6),_e.uRcol.value[h].copy(f.col),this.bb.union(new bn(new F(d,p,g),new F(d+m,p+x,g+v)))}),t.build(this,s);let r=s.core.occ,a=(f,h=this.root)=>{if(!f.p.length)return null;f.shade(r);let d=new ee(f.build(),this.mat);return d.castShadow=d.receiveShadow=!0,h.add(d),d};this.m={};for(let f of["core","left","right","fp","top"])this.m[f]=a(s[f]);this.m.fp&&(this.m.fp.castShadow=!1);let o=this.bb,l=this.mid=(o.min.x+o.max.x)/2;for(let f of["L","R"]){let h=new vn,d=f==="L"?o.min.x-.1:o.max.x+.1,p=a(s[f],h);p&&(p.position.x=-d),h.position.x=d,this.root.add(h),this.m[f]=h}for(let[f,h]of Object.entries(this.ev)){let d=new ee(h.k.build(),this.evm(f));d.castShadow=d.receiveShadow=!0,d.position.set(h.p[0],h.p[1],h.p[2]),d.rotation.y=h.ry||0,this.root.add(d),h.m=d,h.hide&&(d.visible=!1)}this.open=1,this.doors(1),this.ppl=e,this.slot={},await Promise.all(e.map(async(f,h)=>{let d=cc(f,await Na(f));this.figs[f]=d,d.userData.id=f,d.userData.i=h,d.position.copy(this.trayPos(f)),d.rotation.y=0,this.S.add(d)}));let c=o.getCenter(new F),u=this.R=o.getSize(new F).length()/2;this.key.position.set(c.x-5.5,c.y+10.5,15.5),this.key.target.position.copy(c),this.key.intensity=430*(t.key??1),this.home={tx:c.x,ty:c.y-.1,tz:c.z*.3,el:.17,az:-.28},this.benchG.position.set(l,o.min.y-.42,.5),this.winM.position.x=l,this.shadow(),this.sv0=void 0,this.state(0,!0)}evm(t){let e=Ia({});return e.userData.u.uTint.value.set("#ffd27a"),e}light(t){this.def.rooms.forEach((e,n)=>{let s=t[e.id];s!==void 0&&this.to("L"+n,500,r=>{let a=typeof s=="number"?e.col.clone().multiplyScalar(s):s;_e.uRcol.value[n].lerp(a,r)})})}evd(t,e,n,s,r,a={}){let o=new wn;r(o),this.ev[t]={k:o,p:[e,n,s],...a}}room(t){return this.def.rooms.find(e=>e.id===t)}pool(t,e,n,s,r,a=0,o={}){let l=new ee(a?new yi(s,a,r):new nn(s,r,1,1).rotateX(-Math.PI/2),new Xe({transparent:!0,depthWrite:!a,uniforms:{t:_e.uT,a:{value:o.a??.72},c:{value:is(o.c||"#123c40").clone()},g:{value:o.g??1},fg:{value:o.fog??0}},vertexShader:"varying vec3 w,n,e;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normal;e=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec3 w,n,e;uniform float t,a,g,fg;uniform vec3 c;void main(){vec2 p=w.xz*3.;float s=sin(p.x*1.3+t*.9+sin(p.y*1.7+t*.5))+sin(p.y*2.1-t*.8+sin(p.x*.9));vec3 N=normalize(n+vec3(cos(p.x*1.3+t*.9+s),0.,cos(p.y*2.1-t*.8+s))*.09*n.y);vec3 V=normalize(e);float f=pow(1.-max(dot(N,V),0.),3.);vec3 H=normalize(V+normalize(vec3(-.4,.8,.5)));float sp=pow(max(dot(N,H),0.),90.);gl_FragColor=vec4(c*(.55+.2*s*.5)+vec3(.35,.5,.52)*f*.5*g+vec3(1.,.8,.5)*sp*.7*mix(1.,.25,fg),a+f*.25);if(fg>0.){float d=smoothstep(10.,46.,length(e));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.0105,.028,.034),d);}}"}));return l.position.set(t,e+a/2,n),this.root.add(l),l}shell(t,e){let n=this.room(t),[s,r,a,o,l,c]=n.b,u=this.K.core,f=.07,h=e.edge||{c:"#4a2416",c2:"#6b3a22",pat:16,r:.5};u.box(s+o/2,r-.16,a+c/2,o+.14,.14,c+.1,{...h,b:.01,no:1}),u.box(s+o/2,r-.012,a+c/2,o,.012,c,{b:0,grid:.17,no:1,r:.5,...e.floor});let d=[["x",a-f/2,s-f/2,s+o+f/2,"back"],["z",s-f/2,a,a+c,"l"],["z",s+o+f/2,a,a+c,"r"]];for(let[p,g,m,x,v]of d){if(e[v]===!1)continue;let A=e[v+"H"]||[],_=v==="l"&&e.extL?this.K.left:v==="r"&&e.extR?this.K.right:u;Pa(_,p,g,m,x,r,l,A,{r:.85,...e.wall,...e[v+"W"]||{}},f);for(let C of A)C[4]||La(_,p,g,C,r,e.trim||void 0,f+.06);if(e.dado){let C=e.dado,E=v==="l"?1:-1;Pa(_,p,g+(p==="x"?1:E)*(f/2+.008),p==="x"?m+f:m,p==="x"?x-f:x,r,C.h,A.map(y=>[y[0],y[1]+.1,Math.max(0,y[2]-.05),Math.max(y[3],C.h)]),C,.022),Pa(_,p,g+(p==="x"?1:E)*(f/2+.014),p==="x"?m+f:m,p==="x"?x-f:x,r+C.h,.035,A.filter(y=>y[3]>C.h).map(y=>[y[0],y[1]+.1,0,.035]),{...h,pat:16},.045)}}if(this.K.fp.box(s+o/2,r+l-.07,a+c/2,o,.02,c,{c:e.ceil||"#8c8470",c2:"#6b6454",pat:5,b:0,grid:.3,no:1,r:.9}),!e.noFront){let p=e.frontH||[];Pa(this.K.fp,"x",a+c+f/2,s-f,s+o+f,r,l,p,{r:.85,...e.wall},f);for(let g of p)La(this.K.fp,"x",a+c+f/2,g,r,void 0,f+.06)}}facade(t,e,n,s,r,a,o){(t<(this.bb.min.x+this.bb.max.x)/2?this.K.L:this.K.R).box(t,e,n,s,r,a,o)}clock(t,e,n,s,r=.32,a=1){this.K.core.at(t,e,n,s,u=>q.clock(u,r));let o=new vn;o.position.set(t,e,n),o.rotation.y=s;let l=(u,f)=>{let h=new wn;h.box(0,-.02,.045,f,u,.008,{c:"#120d0a",b:.002,no:1});let d=new ee(h.build(),this.mat);return o.add(d),d},c={h:l(r*.5,.028),m:l(r*.76,.018),on:a};return this.root.add(o),this.hands.push(c),c}setClock(t){for(let e of this.hands){let n=e.stop!==void 0?Math.min(e.stop,t):t;e.m.rotation.z=-n/60*Math.PI*2,e.h.rotation.z=-n/720*Math.PI*2}}mirrorAt(t,e,n,s,r,a){this.mir={x:t,y:e,z:n,ry:s,w:r,h:a}}trayPos(t){let e=this.ppl.length,n=this.ppl.indexOf(t),s=this.bb;return new F((s.min.x+s.max.x)/2+(n-(e-1)/2)*Math.min(1.05,(s.max.x-s.min.x)/e),s.min.y-.36,s.max.z+1.15)}spot(t,e,n){let s=this.room(t),r=s.spots,a=s.own?.[e];if(a)return a;let o=new Set(n.filter(c=>s.own?.[c]).map(()=>-1)),l=n.filter(c=>!s.own?.[c]);return r[l.indexOf(e)%r.length]}world(t,e){let n=this.room(t);return new F(n.b[0]+e[0],n.b[1]+.066+(e[3]||0),n.b[2]+e[1]).applyMatrix4(this.root.matrixWorld)}place(t,e={}){let n={};for(let[s,r]of Object.entries(t))r&&(n[r]=n[r]||[]).push(s);this.pos={...t};for(let s of this.ppl){let r=this.figs[s],a=t[s],o=a?this.world(a,this.spot(a,s,n[a])):this.trayPos(s),l=a&&this.spot(a,s,n[a]),c=a&&l[2]||0,u=e.down?.includes(s);this.move(s,o,c,u,a&&this.room(a).float?{...e,float:{[s]:this.room(a).float}}:e)}}tray(t){for(let e of this.ppl){let n=this.figs[e];(!this.fp||this.fp.p!==e)&&(n.visible=t||!!this.pos?.[e])}this.dirty=1}move(t,e,n,s,r={}){let a=this.figs[t],o=a.position.clone(),l=a.rotation.y,c=a.rotation.x,u=s?-Math.PI/2:0;a.userData.down!==s&&(a.userData.down=s,a.userData.face(s?"dead":"calm"));let f=o.distanceTo(e),h=e.clone();if(s&&(h.y+=r.float?.[t]??.2,h.z+=.7),a.userData.sh.visible=!s,f<.01&&Math.abs(l-n)<.01&&Math.abs(c-u)<.01)return;let d=r.ms??380+Math.min(500,f*60),p=r.glide?0:Math.min(1.1,.25+f*.14),g=a.userData.i;this.to("F"+t,d,m=>{let x=Ds(m);a.position.lerpVectors(o,h,x),a.position.y+=Math.sin(Math.PI*x)*p*(s?.2:1),a.position.z+=r.glide?0:Math.sin(Math.PI*x)*Math.min(1.6,f*.5)*(f>1?1:0),a.rotation.y=Tr(l,n,x),a.rotation.x=Tr(c,u,s?Ds(Math.min(1,m*1.5)):x),a.rotation.z=Math.sin(m*Math.PI*3)*.05*(1-m),this.dirty=1},r.glide?0:g*45,()=>{r.land!==!1&&f>.05&&this.onLand?.(t)})}to(t,e,n,s=0,r){this.an=this.an.filter(a=>a.id!==t),this.an.push({id:t,t0:this.now+s,ms:this.instant?0:e,fn:n,done:r})}state(t,e){this.ti=t,this.def.state&&this.def.state(this,t),this.dirty=1,e&&this.flush()}flush(){let t=this.an;this.an=[];for(let e of t)e.fn(1),e.done?.();this.shadow()}shadow(){this.G.r.shadowMap.needsUpdate=!0}doors(t){this.open=t;let e=Ds(ai(t,0,1))*2.05;this.m.L&&(this.m.L.rotation.y=-e,this.m.R.rotation.y=e,this.m.L.visible=this.m.R.visible=t<.999),this.m.top&&(this.m.top.position.y=Ds(ai(t*1.3,0,1))*7,this.m.top.visible=t<.8),this.dirty=1}fit(t={}){let e=this.bb,n=e.max.x-e.min.x+1,s=e.max.y-e.min.y+(t.tray?2.2:1),r=this.G,a=(r.h-this.ins.b-this.ins.t)/r.h,o=Math.tan(r.cam.fov*Math.PI/360);return Math.max(s/2/o/a,n/2/o/r.cam.aspect)+(e.max.z-e.min.z)*.5}goHome(t=900){let e=(this.placing,1);this.fly({...this.home,ty:this.home.ty-.45,d:this.fit({tray:1})},t),this.free=!0}fly(t,e=900){let n={...this.w};this.an=this.an.filter(s=>s.id!=="cam"),this.to("cam",e,s=>{let r=Ds(s);for(let a in t)this.w[a]=Tr(n[a],t[a],r);(e===0||s===1)&&Object.assign(this.o,{})})}lookRoom(t,e={}){let n=this.room(t),[s,r,a,o,l,c]=n.b,u=new F(s+o/2,r+l*.46,a+c*.5).applyMatrix4(this.root.matrixWorld),f=Math.tan(this.G.cam.fov*Math.PI/360),h=(this.G.h-this.ins.b-this.ins.t)/this.G.h;this.fly({tx:u.x,ty:u.y,tz:u.z,d:Math.max(l*.62/f/h,o*.6/f/this.G.cam.aspect)+c*.5,az:e.az??ai((u.x-this.mid)*-.07,-.3,.3),el:e.el??.2,...e.x},e.ms??1e3)}lookEv(t,e=1e3){let n=this.ev[t],s=n.m.getWorldPosition(new F);this.fly({tx:s.x,ty:s.y+(n.cy||.1),tz:s.z,d:(n.d||2.3)*(this.G.cam.aspect<1?1.25:1),az:n.az??.15,el:n.el??.42},e)}wear(t){if(this.hat){this.hat.removeFromParent(),this.hat=null;for(let o of Object.values(this.ev))o.hide||(o.m.visible=!0)}if(!t)return;let[e,n,s]=t,r=this.ev[n],a=this.hat=new ee(r.m.geometry,r.m.material);a.castShadow=!0,a.position.set(0,s,-.02),this.figs[e].add(a),r.m.visible=!1,this.dirty=1}enter(t,e,n=0,s=62){let r=this.figs[t],a=r.userData.eye*1;this.pre={...this.w};let o=r.position.clone();o.y+=a-.066,this.fp={p:t,pos:o,yaw:e??r.rotation.y,pitch:n,fov:s,k:0},r.visible=!1,this.m.fp&&(this.m.fp.visible=!0),this.doors(.9995),this.m.L.visible=this.m.R.visible=!1,_e.uFP.value=1,this.G.cam.near=.03,this.setMirror(!0),this.def.onEnter?.(this,this.fp),this.to("fp",1100,l=>{this.fp&&(this.fp.k=Ds(l))}),this.shadow()}leave(){this.fp&&(this.figs[this.fp.p].visible=!0,this.def.onLeave?.(this),this.fp=null,_e.uFP.value=0,this.G.cam.near=.1,this.G.cam.fov=30,this.G.cam.updateProjectionMatrix(),this.setMirror(!1),this.doors(1),this.shadow())}setMirror(t){if(!this.mir)return;let{x:e,y:n,z:s,ry:r,w:a,h:o}=this.mir;if(t&&!this.mirror){let l=Math.min(innerWidth*2,1600),c=this.mirror=new Ra(new nn(a,o),{textureWidth:l,textureHeight:l*o/a|0,clipBias:.003,color:"#c9d2cc",multisample:4});c.position.set(e,n,s),c.rotation.y=r,this.root.add(c)}this.mirror&&(this.mirror.visible=t)}talk(t,e){this.tk&&this.untalk();let n=this.figs[t],s=!!n;n||(n=cc(t,e),n.userData.id=t,this.S.add(n));let r=new F(0,0,70);this.tk={p:t,f:n,own:s,pos:n.position.clone(),rot:n.rotation.clone(),w:{...this.w},k:[this.key.position.clone(),this.key.target.position.clone(),this.key.intensity],win:this.winM.position.clone(),sh:n.userData.sh.visible,v:n.visible},this.an=this.an.filter(l=>l.id!=="F"+t&&l.id!=="cam"),this.tk.bv=this.benchG.visible,this.tk.wv=this.winM.visible,this.winM.visible=!0,this.root.visible=this.benchG.visible=!1;for(let l of Object.values(this.figs))l.visible=l===n;n.visible=!0,n.position.copy(r),n.rotation.set(0,.22,0),this.key.position.set(3.4,4.6,75.5),this.key.target.position.set(0,1.2,70),this.key.intensity=190,this.winM.position.set(-3,4,58);let a=n.userData.eye-.13,o=this.G.cam.aspect<1?1:.8;Object.assign(this.w,{tx:0,ty:a-.12,tz:70,d:3.1*o+.3,az:-.1,el:.03}),Object.assign(this.o,this.w),this.o.d+=.7,this.focus=.3,this.rim.intensity=2.2,this.dirty=1,this.shadow()}untalk(){let t=this.tk;if(t){this.tk=null,this.root.visible=!0,this.benchG.visible=t.bv,this.winM.visible=t.wv;for(let e of Object.values(this.figs))e.visible=!0;t.own?(t.f.position.copy(t.pos),t.f.rotation.copy(t.rot),t.f.userData.sh.visible=t.sh,t.f.visible=t.v,t.f.userData.face(t.f.userData.down?"dead":"calm")):(this.S.remove(t.f),t.f.userData.m.dispose()),this.key.position.copy(t.k[0]),this.key.target.position.copy(t.k[1]),this.key.intensity=t.k[2],this.winM.position.copy(t.win),this.rim.intensity=.9,this.focus=void 0,Object.assign(this.w,t.w),Object.assign(this.o,t.w),this.shadow()}}nod(t){let e=this.tk;if(!e)return;e.f.userData.face(t||"calm");let n=e.f.rotation.y,s=.1+Math.random()*.3;this.to("nod",420,r=>{this.tk&&(e.f.rotation.y=Tr(n,s,Ds(r)),e.f.rotation.z=Math.sin(r*Math.PI)*.045,this.dirty=1)})}ray(t,e){let n=new pr;return n.setFromCamera(new ct(t/this.G.w*2-1,1-e/this.G.h*2),this.G.cam),n}scr(t){let e=t.clone().project(this.G.cam);return[(e.x+1)/2*this.G.w,(1-e.y)/2*this.G.h,e.z]}pickFig(t,e){let n=this.ray(t,e),s=Object.values(this.figs).filter(l=>l.visible),r=n.intersectObjects(s.map(l=>l.userData.mesh),!1)[0];if(r)return r.object.parent.userData.id;let a=null,o=30;for(let l of s){let c=this.scr(l.position.clone().add(new F(0,.9,0))),u=Math.hypot(c[0]-t,(c[1]-e)*.6);u<o&&(o=u,a=l.userData.id)}return o<16?a:null}pickEv(t,e,n=30,s){let r=s&&this.room(s).b,a=null,o=n,l=this.G.cam.position,c=this.m.core,u=new pr;for(let[f,h]of Object.entries(this.ev)){if(!h.m.visible)continue;let d=h.m.position;if(r&&!(d.x>r[0]-.1&&d.x<r[0]+r[3]+.1&&d.y>r[1]-.1&&d.y<r[1]+r[4]))continue;let p=h.m.getWorldPosition(new F);p.y+=h.cy??.1;let g=this.scr(p);if(g[2]>1)continue;let m=Math.hypot(g[0]-t,g[1]-e);if(m<o){let x=p.clone().sub(l),v=x.length();u.set(l,x.normalize()),u.far=v-.45,(s||!u.intersectObject(c,!1).length)&&(o=m,a=f)}}return a}pickRoom(t,e){let n=this.ray(t,e).ray.clone().applyMatrix4(this.root.matrixWorld.clone().invert()),s=null,r=1e9,a=new F;for(let o of this.def.rooms){let[l,c,u,f,h,d]=o.b;if(n.intersectBox(new bn(new F(l,c,u),new F(l+f,c+h,u+d)),a)){let p=a.distanceTo(n.origin);p<r&&(r=p,s=o.id)}}return s}portrait(t,e){let n=cc(t,e),s=new gi;s.environment=this.S.environment,s.environmentIntensity=.5,s.background=new zt("#22393a");let r=new Ss("#ffe0b8",3.2);r.position.set(1.5,2,2.4);let a=new Ss("#7ab0c0",1.6);a.position.set(-2,1,-1),s.add(n,r,a),n.rotation.y=.28;let o=new Qe(20,1,.1,9),l=n.userData.eye-.02;o.position.set(0,l-.03,1.55),o.lookAt(0,l-.09,0);let c=192,u=new en(c,c,{samples:4}),f=this.G.r,h=_e.uAmb.value.clone();_e.uAmb.value.set("#2a3f44"),f.setRenderTarget(u),f.render(s,o);let d=new Uint8Array(c*c*4);f.readRenderTargetPixels(u,0,0,c,c,d),f.setRenderTarget(null),u.dispose(),_e.uAmb.value.copy(h),n.userData.m.dispose();let p=document.createElement("canvas");p.width=p.height=c;let g=p.getContext("2d"),m=g.createImageData(c,c);for(let x=0;x<c;x++)for(let v=0;v<c;v++){let A=((c-1-x)*c+v)*4,_=(x*c+v)*4;for(let C=0;C<3;C++)m.data[_+C]=255*Math.pow(Math.min(1,d[A+C]/255*1.15),1/2.2);m.data[_+3]=255}return g.putImageData(m,0,0),p.toDataURL("image/jpeg",.85)}resize(t,e){this.G.resize(t,e)}get now(){return this._n||0}frame(t,e){this._n=t,this.t+=e,_e.uT.value=this.t;for(let l of this.an.slice()){if(t<l.t0)continue;let c=l.ms?ai((t-l.t0)/l.ms,0,1):1;l.fn(c),c>=1&&(this.an=this.an.filter(u=>u!==l),l.done?.())}for(let l of this.tick||[])l(this.t,e);for(let l of Object.values(this.figs)){let c=l.userData;if(c.bl=(c.bl??Math.random()*5)-e,(this.tk?.f===l||this.fp)&&c.mood&&!c.mood.startsWith("dead")){let f=c.mood.slice(0,-1);c.bl<0&&(c.face(f,1),c.bl<-.12&&(c.bl=2.5+Math.random()*4,c.face(f,0)))}else c.bl<0&&(c.bl=3)}let n=this.G.cam,s=this.o,r=this.w,a=this.instant?1:1-Math.exp(-e*9);for(let l in r)s[l]=Tr(s[l],r[l],a);let o=this.G.fin.uniforms.foc.value;if(this.fp){let l=this.fp,c=l.k,u=Math.cos(l.pitch),f=new F(Math.sin(l.yaw)*u,Math.sin(l.pitch),Math.cos(l.yaw)*u),h=this.orb(this.pre);n.position.lerpVectors(h.p,l.pos,c);let d=h.t.clone().lerp(l.pos.clone().add(f.multiplyScalar(2)),c);n.lookAt(d),n.fov=Tr(30,l.fov*(this.G.cam.aspect<1?1.12:1),c),n.clearViewOffset(),n.updateProjectionMatrix(),o.set(.5,.5,.62,1),this.m.fp&&(this.m.fp.visible=c>.55),this.hideWalls(0)}else{this.m?.fp&&(this.m.fp.visible=!1);let l=this.orb(s);n.position.copy(l.p),n.lookAt(l.t);let c=(this.ins.b-this.ins.t)/2,u=(this.ins.r||0)/2;c||u?n.setViewOffset(this.G.w,this.G.h,u,c,this.G.w,this.G.h):n.view&&n.clearViewOffset(),this.sh&&(n.position.x+=Math.sin(this.t*31)*this.sh*.05,n.position.y+=Math.cos(this.t*37)*this.sh*.05,this.sh=Math.max(0,this.sh-e*1.6)),o.set(.5-u/this.G.w,.5+c/this.G.h,this.focus??(this.G.cam.aspect<1?.44:.5),1),this.hideWalls(s.az)}this.dirty&&t-this.lastShadow>(this.G.touch?50:24)&&(this.shadow(),this.lastShadow=t,this.dirty=this.an.length?1:0),this.G.render(this.S,this.t)}hideWalls(t){this.m?.left&&(this.m.left.visible=this.fp||t>-.5),this.m?.right&&(this.m.right.visible=this.fp||t<.5)}orb(t){let e=new F(t.tx,t.ty,t.tz);return{t:e,p:new F(e.x+Math.sin(t.az)*Math.cos(t.el)*t.d,e.y+Math.sin(t.el)*t.d,e.z+Math.cos(t.az)*Math.cos(t.el)*t.d)}}orbit(t,e){if(this.fp){this.fp.yaw+=t*.0042,this.fp.pitch=ai(this.fp.pitch+e*.0036,-1.1,1.1);return}this.an=this.an.filter(n=>n.id!=="cam"),this.w.az=ai(this.w.az-t*.0062,-1.05,1.05),this.w.el=ai(this.w.el+e*.005,-.04,1.1)}zoom(t){if(this.fp){this.fp.fov=ai(this.fp.fov*t,22,78);return}this.an=this.an.filter(e=>e.id!=="cam"),this.w.d=ai(this.w.d*t,2.2,this.fit({tray:1})*1.25)}pan(t,e){if(this.fp)return;let n=this.w.d*.0012,s=this.bb;this.w.tx=ai(this.w.tx-t*n*Math.cos(this.w.az),s.min.x,s.max.x),this.w.ty=ai(this.w.ty+e*n,s.min.y,s.max.y)}};Sr();var Ar=class{constructor(t,e){this.d=t,this.T=t.times.length,this.s=e||{found:[],heard:[],broken:[],rec:Object.fromEntries(Object.keys(t.people).map(n=>[n,t.times.map((s,r)=>t.given?.[n]?.[r]??null)])),slips:0,hints:0,runs:0,night:!1,done:!1,met:[]}}line(t){return this.d.lines.find(e=>e.id===t)}has(t){return t.startsWith("break:")?this.s.broken.includes(t.slice(6)):t.startsWith("ev:")?this.s.found.includes(t.slice(3)):!1}ok(t){return!t.need||[].concat(t.need).every(e=>this.has(e))}lines(t){return this.d.lines.filter(e=>(!t||e.by===t)&&this.ok(e))}evOn(t){return this.ok(this.d.evidence[t])}evTotal(){return Object.keys(this.d.evidence).length}find(t){return this.s.found.includes(t)||!this.d.evidence[t]?!1:(this.s.found.push(t),!0)}challenge(t,e){let n=this.d.breaks.find(s=>s.line===t);return n&&!this.s.broken.includes(t)&&n.with.includes(e)?(this.s.broken.push(t),{ok:!0,br:n}):n?.near?.[e]?{ok:!1,near:n.near[e]}:(this.s.slips++,{ok:!1})}pinned(t,e){return this.d.given?.[t]?.[e]!=null}put(t,e,n){return this.pinned(t,e)||this.s.night?!1:(this.s.rec[t][e]=n,!0)}accept(t){let e=this.line(t),n=0;for(let s of e.claim||[])for(let r of s.t)this.put(s.who,r,s.room)&&n++;return n}agrees(t){return(this.line(t).claim||[]).every(n=>n.t.every(s=>this.s.rec[n.who][s]===n.room))}at(t){return Object.fromEntries(Object.keys(this.d.people).map(e=>[e,this.s.rec[e][t]]))}empty(){let t=0;for(let e in this.s.rec)t+=this.s.rec[e].filter(n=>!n).length;return t}wrong(){let t=[];for(let e in this.s.rec)this.s.rec[e].forEach((n,s)=>{n!==this.d.truth[e][s]&&t.push([e,s])});return t}run(){this.s.runs++;let t=this.empty(),e=this.wrong();return e.length?(this.s.slips++,{ok:!1,empty:t,wrong:e.length}):(this.s.night=!0,{ok:!0})}accuse(t){let e=this.d.accuse,n=["who","how","why"].filter(s=>t[s]!==e[s].answer);return n.length?(this.s.slips++,{ok:!1,bad:n}):(this.s.done=!0,{ok:!0})}hint(){let t=this.d.hints.find(e=>!e.until(this));return t?t.say:null}grade(){let t=this.s.slips+this.s.hints*2;return t===0?["Flawless joinery","Not one cut in the wrong place."]:t<=3?["Clean work","A slip or two, sanded out."]:t<=8?["Sound work","It holds, and that is what matters."]:["Rough work","Glue and stubbornness, but it stands."]}},Pe=i=>t=>t.s.broken.includes(i),$n=i=>t=>t.s.found.includes(i),Mi=i=>i.s.night;var Zf={id:1,title:"Ten Past Twelve",place:"Caf\xE9 Lucero, Escolta",date:"Sunday, 11 July 1937",times:["11:40","11:50","12:00","12:10"],mins:[700,710,720,730],victim:"hilario",brief:[{who:"tomas",text:"Hilario Lucero, fifty-one. He owned the caf\xE9 with his name over the door. His singer found him at twenty past twelve, on the floor of his office, with his head broken."},{who:"tomas",text:"Four other people were in the building. They had all night to agree on a story and they still have four different ones."},{who:"tomas",text:"You have my measurements and my photographs. Build it for me, Remedios, and then tell me who could not have been where they say they were."}],people:{hilario:{name:"Hilario",full:"Hilario Lucero",job:"Owner. Dead."},ignacio:{name:"Ignacio",full:"Ignacio Roa",job:"Newspaper proofreader, regular customer"},ben:{name:"Ben",full:"Benito Tuazon",job:"Barman"},celia:{name:"Celia",full:"Celia Vergara",job:"Singer"},arturo:{name:"Arturo",full:"Arturo Pangan",job:"Pianist and bandleader"}},truth:{hilario:["salon","office","office","office"],ignacio:["bar","bar","bar","bar"],celia:["salon","office","dressing","dressing"],ben:["bar","bar","alley","bar"],arturo:["bar","bar","office","salon"]},given:{hilario:[null,null,null,"office"]},deadFrom:3,evidence:{clock:{name:"The only clock",text:"A plain face, with marks where the numbers should be. It hangs on the left wall of the salon, behind the back of anyone who sits at the bar."},siphon:{name:"A soda siphon",text:"Thick blue glass with a steel head, and a dent in the steel that fits the wound. It belongs on the bar downstairs. Somebody carried it up."},phone:{name:"Telephone, off the hook",text:"The exchange keeps a log. A call was put through to Hilario at eight minutes to twelve, and the line went dead at one minute past with the other man still talking. So that is when he died."},cigarette:{name:"Lipstick on a cigarette",text:"Half smoked, in the ashtray on Hilario's desk. The red is stage lipstick. One person in this building paints her mouth."},letter:{name:"A recording company's letter",text:'Terms for a song called "Bago Mag-umaga", words and music by Hilario Lucero. The manuscript is pinned behind it. The notes are small and lean to the left, in the same hand as the set list on the piano.'},keys:{name:"Stains on the piano keys",text:"Two smears on the lowest keys. Blood, and dry. It is on the keys and nowhere else, so the last person to play had it on his hands when he sat down."},ice:{name:"The ice seller's receipt",text:"One block of ice, Caf\xE9 Lucero, twelve midnight, paid in the alley. There are two bottles of the house gin hidden under the sacking, and no receipt for those."},mirror:{name:"What Ignacio saw",sight:1,text:"The clock is behind his stool. He can only see it in the mirror, over the bottles, and a mirror turns a clock around. When the hands say ten to twelve, the mirror says ten past."}},sights:[{who:"ignacio",room:"bar",yaw:Math.PI/2+.1,pitch:.13,fov:46,t:1,gives:"mirror"}],lines:[{id:"i1",by:"ignacio",text:"I sat down at the bar at half past eleven and did not get up until somebody screamed. At my age one chooses a stool and commits to it.",claim:[{who:"ignacio",t:[0,1,2,3],room:"bar"}]},{id:"i2",by:"ignacio",text:"Arturo had the stool beside mine. When he got up I looked at the clock, the way you do when a man leaves before you. Ten past twelve exactly.",claim:[{who:"arturo",t:[0,1,2,3],room:"bar"}]},{id:"i4",by:"ignacio",text:"Around midnight I wanted soda for my whisky. I called twice. There was nobody behind the counter, and the siphon was gone from its place."},{id:"i2b",by:"ignacio",need:"break:i2",text:"So it was ten to twelve when he left me. Thirty years I have read proofs, and I read a clock backwards.",claim:[{who:"arturo",t:[0,1],room:"bar"}]},{id:"i3b",by:"ignacio",need:"break:i2",text:"And there was a silence after that. A long one. The piano only started again at ten past, by the real clock. Something slow. He was still playing it when she screamed.",claim:[{who:"arturo",t:[3],room:"salon"}]},{id:"b1",by:"ben",text:"I was behind my bar from opening until the scream. A barman who leaves his bar gets robbed.",claim:[{who:"ben",t:[0,1,2,3],room:"bar"}]},{id:"b2",by:"ben",text:"Don Hilario came down at twenty to twelve to hear the last number. Then he went up to his office, and I never saw him on his feet again.",claim:[{who:"hilario",t:[0],room:"salon"},{who:"hilario",t:[1],room:"office"}]},{id:"b1b",by:"ben",need:"break:b1",text:"At midnight I was out in the alley, buying ice and selling two bottles of the house gin. Five minutes, no more. I was behind the bar before it and after it.",claim:[{who:"ben",t:[2],room:"alley"},{who:"ben",t:[0,1,3],room:"bar"}]},{id:"b3",by:"ben",need:"break:b1",text:"I could hear Miss Celia through her window the whole time I was out there. Scales, up and down, up and down. Nobody else in Manila sounds like that.",claim:[{who:"celia",t:[2],room:"dressing"}]},{id:"c1",by:"celia",text:"I sang until a quarter to twelve. Then I went to my dressing room, and I stayed in it until I went to ask Hilario for my wages and found him on the floor.",claim:[{who:"celia",t:[0],room:"salon"},{who:"celia",t:[1,2,3],room:"dressing"}]},{id:"c2",by:"celia",text:"Did he have enemies? He had employees."},{id:"c1b",by:"celia",need:"break:c1",text:"I was up there at ten to twelve. I asked for three months of wages and he laughed. Then the telephone rang and he waved me out like a waiter. He was alive, and he was rude.",claim:[{who:"celia",t:[1],room:"office"},{who:"hilario",t:[1],room:"office"}]},{id:"c3",by:"celia",need:"break:c1",text:"I was back in my own room before midnight, doing my scales with the window open. A man was haggling over ice in the alley. I did not stop until a quarter past.",claim:[{who:"celia",t:[2,3],room:"dressing"},{who:"celia",t:[0],room:"salon"}]},{id:"a1",by:"arturo",text:"I was on the stool beside old Ignacio until after midnight. Ask him. He checks things for a living.",claim:[{who:"arturo",t:[0,1,2],room:"bar"}]},{id:"a2",by:"arturo",text:"Then I went back to the piano. I was playing when she screamed, and the whole house heard me. You cannot play a piano and kill a man upstairs.",claim:[{who:"arturo",t:[3],room:"salon"}]},{id:"a3",by:"arturo",text:"Hilario and I had no quarrel. Eleven years I worked for him. He loved my music."},{id:"a1b",by:"arturo",need:"break:a1",text:"Then I was walking up and down in front of the stage at midnight, getting the stiffness out of my hands. No, nobody saw me. The room was empty.",claim:[{who:"arturo",t:[2],room:"salon"}]},{id:"a3b",by:"arturo",need:"break:a3",text:"I wrote that song for my wife, the year she was ill. He told me it was not good enough to play. Then he sold it with his own name on the label."},{id:"a4",by:"arturo",need:"break:a1b",text:"I have nothing else to say about my hands."}],breaks:[{line:"i2",with:["mirror"],near:{clock:"The clock is behind his stool. So how did he read it without turning round? I should sit where he sat, and look."},say:[{who:"you",text:"Se\xF1or Roa, which way were you facing?"},{who:"ignacio",mood:"calm",text:"The bar, naturally. One does not face away from a bar."},{who:"you",text:"The clock is on the other side of the room. You read it in the mirror."},{who:"ignacio",mood:"shock",text:"In the... Oh. Oh, dear God. Then it was ten minutes *to*."}]},{line:"b1",with:["i4","ice"],say:[{who:"you",text:"A customer called for soda at midnight and nobody came. And the ice seller wrote you a receipt."},{who:"ben",mood:"worry",text:"He writes receipts? Since when does Isko write receipts?"},{who:"ben",mood:"sad",text:"All right. All right. It was the gin."}]},{line:"c1",with:["cigarette"],say:[{who:"you",text:"There is a cigarette on his desk with your lipstick on it. You were in that room before you found him."},{who:"celia",mood:"anger",text:"And if I had told your lieutenant that, where would I be sitting now?"},{who:"celia",mood:"sad",text:"I went to ask for my money. That is all I did. I asked."}]},{line:"a1",with:["i2b","mirror","i3b"],say:[{who:"you",text:"Ignacio read the clock in the mirror. You left that stool at ten to twelve."},{who:"arturo",mood:"sly",text:"He is an old man with a glass in his hand."},{who:"arturo",mood:"worry",text:"Ten to, then. What does it matter? I was downstairs."}]},{line:"a3",with:["letter"],say:[{who:"you",text:"This song on his desk. It has his name on it, and your handwriting."},{who:"arturo",mood:"anger",text:"Put that down, please."},{who:"arturo",mood:"sad",text:"Please. It has been handled enough."}]},{line:"a1b",with:["keys"],say:[{who:"you",text:"If you were only walking about, why is there blood on the piano keys?"},{who:"arturo",mood:"shock",text:"Which keys?"},{who:"you",text:"The low ones. Where the song begins."}]}],hints:[{until:$n("cigarette"),say:["Somebody left something on Hilario's desk.","Look in the ashtray in the office.","Tap the office, then the ashtray at the front edge of the desk."]},{until:Pe("c1"),say:["One of them says she only went upstairs once.","The lipstick on the cigarette belongs to Celia.","Question Celia. Challenge her first line with the cigarette."]},{until:Pe("b1"),say:["A barman who never leaves his bar should have been there to pour the soda.","Ignacio called for soda at midnight and nobody came. Who says he was there?","Question Ben. Challenge his first line with what Ignacio said about the soda, or with the ice receipt."]},{until:$n("mirror"),say:["Ignacio swears by a clock. Where is that clock?","Put Ignacio at the bar at 11:50 and stand where he sat.",'Place Ignacio in the bar, move the time to 11:50, tap his figure and choose "Stand here".']},{until:Pe("i2"),say:["Ignacio told the truth about what he saw. He was wrong about what it meant.","Ten past twelve in a mirror is ten to twelve on the wall.",'Question Ignacio. Challenge "Ten past twelve exactly" with what he saw from his stool.']},{until:Pe("a1"),say:["If Ignacio was wrong, somebody has lost his alibi.","Arturo was not on that stool at midnight.","Question Arturo. Challenge his first line with Ignacio's corrected time."]},{until:$n("keys"),say:["Arturo says he was walking about downstairs. What did he touch after midnight?","Look closely at the piano.","Tap the salon, then the left end of the piano keys."]},{until:Mi,say:["Now put everyone where they truly were, at all four times.","At midnight, one person is in the alley, one in the dressing room, one on a stool, and two in the office.","Arturo: bar, bar, office, salon. Ben is in the alley at 12:00. Celia is in the office at 11:50 and in her dressing room after that. Hilario starts in the salon, then the office."]},{until:i=>i.s.done,say:["Who had blood on his hands when he sat down to play?","The weapon was carried up from the bar. The reason is on the desk, in somebody else's handwriting.","Arturo, with the soda siphon, because Hilario sold his song."]}],accuse:{who:{answer:"arturo"},how:{q:"with",answer:"siphon",opts:{siphon:"the soda siphon",phone:"the telephone",gin:"a bottle of gin",stand:"the microphone stand"}},why:{q:"because",answer:"song",opts:{song:"Hilario had sold a stolen song",wages:"Hilario owed three months of wages",gin:"Hilario had found out about the gin",read:"Hilario had refused to settle a bar debt"}}},reveal:[{t:1,room:"bar",text:"Ten minutes to twelve. Arturo gets up from his stool. Ignacio glances at the mirror and sees ten past."},{t:1,room:"office",text:"Upstairs, Hilario laughs at Celia and waves her out. The telephone is ringing. He has a song to sell."},{t:2,room:"bar",pos:{arturo:"bar",hilario:"office"},text:"Ben slips out for his ice. The counter is empty, and the siphon is standing on it."},{t:2,room:"office",az:-.25,text:"Arturo hears the title through the door. Then he hears the price."},{t:2,room:"office",az:.2,down:["hilario"],fx:"blow",text:"The man on the telephone hears a knock, and after that he hears nothing."},{t:3,room:"salon",fx:"song",text:"Then Arturo goes downstairs and does the one thing his hands know how to do."}],close:[{who:"tomas",text:"He asked me if he could finish the song before we left. I let him. Ignacio cried into his whisky."},{who:"you",text:"Will they print it with the right name?"},{who:"tomas",text:"I sent the letter back to the company with a correction. You may look at it. I had Ignacio check the spelling."}]};var Kf={id:2,title:"What the Shell Lets Through",place:"Casa Milagros, Quiapo",date:"Thursday, 26 August 1937",times:["1:00","1:15","1:30","1:45","2:00"],mins:[60,75,90,105,120],victim:"milagros",amb:{rain:.6},music:"storm",brief:[{who:"tomas",text:"Do\xF1a Milagros Ayala. She kept a boarding house in Quiapo and she kept a ledger. They found her this morning at the foot of her own stairs, with an oil lamp beside her."},{who:"tomas",text:"There was a storm. The power failed, the street flooded, and an old woman fell down in the dark. That is what it looks like. My captain would like me to sign it."},{who:"you",text:"But you have brought me a floor plan."},{who:"tomas",text:"The lamp is standing up. I have fallen down stairs with a lamp, Remedios. They do not land on their feet."}],people:{milagros:{name:"Milagros",full:"Do\xF1a Milagros Ayala",job:"Landlady. Dead."},rivas:{name:"Rivas",full:"Captain Esteban Rivas",job:"Lodger. Constabulary, retired",deny:["I have been questioned by better men, young lady.","You are holding two things that do not touch.","In my day an accusation came with evidence."]},fidel:{name:"Fidel",full:"Fidel Ocampo",job:"Lodger. Law student",mood:"worry",deny:["Objection. I mean, no. That does not follow.","That would not stand up in a courtroom.","I do not think that proves what you want it to."]},luz:{name:"Luz",full:"Luz Magno",job:"Maid",fem:1,deny:["That has nothing to do with me, miss.","I said what I saw, miss.","Ask them. Nobody ever asks them twice."]},violeta:{name:"Violeta",full:"Violeta Serrano",job:"Lodger. Singing teacher",fem:1,mood:"sly",deny:["Darling, no.","You are guessing, and it shows.","What an ugly little thought. And a wrong one."]}},truth:{milagros:["sala","sala","kitchen","zaguan","zaguan"],rivas:["captain","captain","kitchen","zaguan","student"],fidel:["student","student","sala","student","student"],luz:["kitchen","kitchen","azotea","azotea","kitchen"],violeta:["violeta","violeta","captain","violeta","violeta"]},given:{milagros:[null,null,null,null,"zaguan"]},deadFrom:4,evidence:{electric:{name:"The electric clock",text:"It runs off the house current. It stopped at twenty past one, when the power failed across Quiapo, and nobody has started it again."},ledger:{name:"Do\xF1a Milagros's ledger",text:"She lent money to her lodgers, at interest. One page has been cut out with a razor. There is a drop of candle wax on the stub, so it was cut after the lights went out."},iron:{name:"A charcoal iron",text:"Six pounds of cast iron, back on its shelf. It is starting to rust, so it was put away wet, and there is a grey hair caught in the hinge."},candles:{name:"Candles on the kitchen floor",text:"A box of them, dropped and trodden on. She came down in the dark to fetch a light, and this is as far as she got."},letter:{name:"A half-burned letter",text:'From the Constabulary, in answer to hers. "...regret that Captain Esteban Rivas died at his post in 1911. We have no pension in that name." Somebody pushed it into the stove and did not wait to see it burn.'},lamp:{name:"The lamp on the stairs",text:"Standing upright at the bottom step. The glass is whole and the wick is clean. It was never lit. It was put here to be found."},slippers:{name:"Her slippers",text:"The soles are dry. By half past one the zaguan was ankle deep, and she has no water on her feet at all. She did not walk into this room. She was carried."},boots:{name:"Boots full of newspaper",text:"Somebody is drying them out. There is a line of mud at the ankle, the same height as the flood downstairs."},capiz:{name:"What the captain could see",sight:1,text:"The window between the azotea and the sala is capiz, and it was shut against the rain. Shell lets a glow through. It never lets a face through. And with the power gone there was not even a glow."}},sights:[{who:"rivas",room:"azotea",t:3,yaw:-Math.PI/2-.1,pitch:-.06,fov:62,gives:"capiz"},{who:"luz",room:"azotea",yaw:-Math.PI/2-.1,pitch:-.06,fov:62,gives:"capiz"}],lines:[{id:"l5",by:"luz",text:"Do\xF1a Milagros was in the sala with her accounts until the lights went. She did not like to be spoken to while she was adding.",claim:[{who:"milagros",t:[0,1],room:"sala"}]},{id:"l1",by:"luz",text:"I was in the kitchen, banking the fire. When the lights died I went up to the azotea to tie down the washing, because nobody else was going to do it.",claim:[{who:"luz",t:[0,1],room:"kitchen"},{who:"luz",t:[2,3],room:"azotea"}]},{id:"l2",by:"luz",text:"I was out there until nearly two, soaked to the skin, fighting with that rope. There was nobody with me. I would have noticed a pair of hands."},{id:"l3",by:"luz",text:"At two I came back to the kitchen for a dry cloth. The iron was on the wrong shelf. I never put it on that shelf.",claim:[{who:"luz",t:[4],room:"kitchen"}]},{id:"l4",by:"luz",text:"The water came into the zaguan at half past one. I heard it knocking the buckets together."},{id:"r1",by:"rivas",text:"I turned in at midnight and slept like a soldier until twenty to two, when the shutters woke me.",claim:[{who:"rivas",t:[0,1,2],room:"captain"}]},{id:"r2",by:"rivas",text:"At a quarter to two I was on the azotea, looking at the storm. I saw Do\xF1a Milagros through the window, walking about the sala with a candle. I saw her face as plainly as I see yours.",claim:[{who:"rivas",t:[3],room:"azotea"},{who:"milagros",t:[3],room:"sala"}]},{id:"r3",by:"rivas",text:"Then I went and sat with the boy, Fidel. He is afraid of thunder. We were together when she must have fallen, poor woman.",claim:[{who:"rivas",t:[4],room:"student"}]},{id:"r1b",by:"rivas",need:"break:r1",text:"I was asleep in my own bed until the lights failed. After that I went to find a glass of water. I did not get as far as the kitchen.",claim:[{who:"rivas",t:[0,1],room:"captain"}]},{id:"r2b",by:"rivas",need:"break:r2",text:"A shape, then. An old soldier sees shapes. But I was on that azotea, whatever I saw from it.",claim:[{who:"rivas",t:[3],room:"azotea"}]},{id:"r4",by:"rivas",need:"break:r2b",text:"You are taking the word of a housemaid over the word of an officer."},{id:"f1",by:"fidel",text:"I never left my room. The bar examination is in two weeks. I was reading Civil Procedure.",claim:[{who:"fidel",t:[0,1,2,3,4],room:"student"}]},{id:"f2",by:"fidel",text:"Captain Rivas knocked at five minutes to two and sat on my bed until the quarter. He has never been in my room before. He kept asking me what time it was.",claim:[{who:"rivas",t:[4],room:"student"},{who:"fidel",t:[4],room:"student"}]},{id:"f1b",by:"fidel",need:"break:f1",text:"When the lights went, I took a candle and went to the sala and cut my page out of her book. Two hundred and ten pesos. I was back in my room well before a quarter to two.",claim:[{who:"fidel",t:[2],room:"sala"},{who:"fidel",t:[0,1,3,4],room:"student"}]},{id:"f3",by:"fidel",need:"break:f1",text:'I heard her through the floor, down in the kitchen. She was talking to somebody. She said, "I wrote to them, and they answered." Then something heavy fell, and I ran.',claim:[{who:"milagros",t:[2],room:"kitchen"}]},{id:"v1",by:"violeta",text:"I was in my own bed with a novel until two. I read by my lamp. I find a storm very restful, if one has a lamp.",claim:[{who:"violeta",t:[0,1,2,3,4],room:"violeta"}]},{id:"v3",by:"violeta",text:"At a quarter to two something was dragged across the stones downstairs, and then it splashed. The church had just struck the three quarters. I thought it was the furniture floating.",claim:[{who:"milagros",t:[3],room:"zaguan"}]},{id:"v1b",by:"violeta",need:"break:v1",text:"I was in the captain's room at half past one. He had asked me to come. The bed was empty and the sheets were cold, so I waited a few minutes like a fool and went back to mine.",claim:[{who:"violeta",t:[2],room:"captain"},{who:"violeta",t:[0,1,3,4],room:"violeta"}]}],breaks:[{line:"v1",with:["electric"],say:[{who:"you",text:"Your lamp is electric. The power failed at twenty past one."},{who:"violeta",mood:"sly",text:"Then I must have been reading very quickly."},{who:"you",text:"Where were you, Miss Serrano?"},{who:"violeta",mood:"sad",text:"You may write this down. But look at the paper while you do it, not at me."}]},{line:"f1",with:["ledger"],say:[{who:"you",text:"A page was cut from her ledger by candlelight. You have the only candle in the house that was burning."},{who:"fidel",mood:"shock",text:"That is circumstantial."},{who:"you",text:"It has your initials on the stub."},{who:"fidel",mood:"sad",text:"Oh, no. I am going to be a terrible lawyer."}]},{line:"r1",with:["v1b","boots"],say:[{who:"you",text:"You were not in your bed at half past one, Captain. Somebody looked. And your boots have been in the flood."},{who:"rivas",mood:"anger",text:"A gentleman does not discuss who was looking in his bed."},{who:"rivas",mood:"sly",text:"Very well. I was thirsty."}]},{line:"r2",with:["capiz"],near:{l2:"It is her word against his, and they will take his. I need something that is not a word. I should stand where he says he stood.",electric:"The lamps were out, yes. But he says she was carrying a candle. I should look through that window myself."},say:[{who:"you",text:"I stood where you say you stood. That window is capiz shell, and it was closed."},{who:"rivas",text:"And?"},{who:"you",text:"I grew up behind windows like that. You cannot see a face through them. You cannot see a church through them."},{who:"rivas",mood:"worry",text:"I may have... It was dark. One sees what one expects."}]},{line:"r2b",with:["l2","l1"],say:[{who:"you",text:"Luz was on that azotea from half past one until nearly two. She was alone."},{who:"rivas",mood:"anger",text:"The maid says so."},{who:"you",text:"The maid was the only person in this house who was doing her work that night. Yes. She says so."}]}],hints:[{until:Pe("v1"),say:["Somebody was reading by a lamp after the lamps had gone out.","When did the power fail? Look for a clock in the sala.","Examine the electric clock in the sala. Then challenge Violeta's first line with it."]},{until:Pe("f1"),say:["One of the lodgers owed her money.","Open the ledger on the desk in the sala.","Challenge Fidel's first line with the ledger."]},{until:Pe("r1"),say:["Violeta went to see somebody, and he was not there.","The captain says he slept until twenty to two.","Challenge Rivas's first line with what Violeta said about the empty bed, or with the wet boots in his room."]},{until:$n("capiz"),say:["Rivas saw a face through a window. Which window?","Put him where he says he was, at 1:45, and look for yourself.",'Place Rivas on the azotea at 1:45, tap his figure, and choose "Stand here".']},{until:Pe("r2"),say:["Capiz is a shell, not a glass.","He could not have seen her.","Challenge Rivas's second line with what he could see."]},{until:Pe("r2b"),say:["He still says he was on the azotea. Was anybody else there?","Luz was out there the whole time, and she was alone.","Challenge his new line with what Luz said about the rope."]},{until:Mi,say:['If she was dead before the captain "saw" her, where was she at half past one, and who was with her?',"Fidel heard her voice in the kitchen at 1:30. Violeta heard something dragged across the stones at 1:45. And somebody's boots were in the water.","Rivas: his room, his room, kitchen, zaguan, Fidel's room. Milagros: sala, sala, kitchen, zaguan, zaguan. Violeta is in the captain's room at 1:30. Fidel is in the sala at 1:30. Luz: kitchen, kitchen, azotea, azotea, kitchen."]},{until:i=>i.s.done,say:["Somebody burned a letter and made up a fall.","The weapon was put away wet. The letter says the real Captain Rivas is dead.","Rivas, with the charcoal iron, because she had found out he was not Captain Rivas."]}],accuse:{who:{answer:"rivas"},how:{q:"with",answer:"iron",opts:{iron:"the charcoal iron",lamp:"the oil lamp",stairs:"a push down the stairs",jar:"a water jar"}},why:{q:"because",answer:"name",opts:{name:"she had learned that his name was not his own",debt:"of a debt in the ledger",love:"she had found out about a love affair",rent:"she was going to put everybody out of the house"}}},reveal:[{t:1,room:"sala",text:"The lights fail at twenty past one. Milagros closes her ledger and goes down to find a candle."},{t:2,room:"kitchen",az:.25,text:"Somebody has followed her. She is not afraid of him. She tells him she has had an answer to her letter."},{t:2,room:"sala",text:"One floor up, a boy with a razor and a candle hears her say it."},{t:2,room:"kitchen",az:-.2,down:["milagros"],fx:"blow",text:"The man who calls himself Captain Rivas reaches for the shelf."},{t:3,room:"zaguan",down:["milagros"],fx:"splash",text:"He carries her to the foot of the stairs and stands a lamp beside her. He does not notice that her feet are dry."},{t:4,room:"student",down:["milagros"],text:"Then he goes to sit with a frightened boy, and asks him, again and again, what time it is."}],close:[{who:"tomas",text:"His name is Ramos. He was the real captain's cook. He has been wearing a dead man's medals for twenty-six years."},{who:"tomas",text:"He was very polite about it. He wanted to know how you knew about the window."},{who:"you",text:"My father's house had them. You learn what shell keeps to itself."}]};var jf={id:3,title:"The Hat on the Screen",place:"Teatro Paraluman, Santa Cruz",date:"Saturday, 2 October 1937",times:["1:00","1:15","1:30","1:45","2:00"],mins:[60,75,90,105,120],victim:"arnaiz",amb:{rain:.08,film:.3},music:"case",brief:[{who:"tomas",text:"A private screening at one in the morning, for the people who made the picture. Vicente Arnaiz, the producer, watched it from the balcony. At two o'clock the usherette brought him a coffee and he did not take it."},{who:"tomas",text:"And at half past one, everybody in the house saw a shadow cross the bottom of the picture. A lady's hat, as wide as a cartwheel. There is only one hat like that in Manila, and it belongs to the star."},{who:"you",text:"Then you have your murderer."},{who:"tomas",text:"I have four witnesses who saw a hat. I would like to know what was under it."}],people:{arnaiz:{name:"Arnaiz",full:"Vicente Arnaiz",job:"Producer. Dead."},leandro:{name:"Leandro",full:"Leandro Crisol",job:"Director",mood:"anger",deny:["You have no sense of structure.","If this were a script I would send it back.","That is a detail. Details are for the costume department."]},alma:{name:"Alma",full:"Alma Reyes",job:"The star of the picture",fem:1,mood:"worry",deny:["People believe anything about an actress.","That is not what you think it is.","Please be careful. That is how the newspapers do it."]},gorio:{name:"Gorio",full:"Gregorio Santos",job:"Projectionist",deny:["That is not how the machine works.","You are threading it wrong, miss.","No. Look again."]},perla:{name:"Perla",full:"Perla Dizon",job:"Usherette",fem:1,deny:["I only carry the torch, miss.","I do not think that is right.","I said what I saw."]}},truth:{arnaiz:["lobby","balcony","balcony","balcony","balcony"],leandro:["auditorium","backstage","balcony","lobby","auditorium"],alma:["auditorium","lobby","booth","booth","auditorium"],gorio:["booth","booth","booth","backstage","booth"],perla:["lobby","auditorium","auditorium","lobby","balcony"]},given:{arnaiz:[null,null,null,null,"balcony"]},deadFrom:4,evidence:{hat:{name:"The hat",text:"It was on the floor in the last row of the balcony. The band inside has been stretched, and there is a pin missing from the crown."},pin:{name:"A hatpin",text:"Eight inches of steel, pushed in at the base of the skull. Almost no blood, and all of it on his own seat. He sat down there at a quarter past one and he never moved again."},trunk:{name:"The costume trunk",text:"The hatbox is open and empty. Hat and pin were both kept here, behind the screen. Whoever used them came here first."},chalk:{name:"White footprints",text:"The screen was repainted today and the floor behind it is white with dust. Two people came through. One wore rubber slippers. The other wore a long, narrow shoe, and it was here first."},spool:{name:"A spool that is too full",text:"A reel of film runs eleven minutes. This spool has two of them, joined end to end. For twenty-two minutes the projector did not need anybody."},ring:{name:"A ring on a nail",text:"A woman's wedding ring, hung above the projector where the operator can see it while he works."},contract:{name:"A bill of sale",text:"Arnaiz has sold the negative of this picture to a refinery, to be washed for the silver in it. Collection is tomorrow morning. By noon there would have been no picture."},beam:{name:"Over her head",sight:1,text:"The light leaves the booth high up and comes down toward the screen. Here in the last row, it passes clean over Alma's head, hat and all. To put a shadow on the screen from here you would have to be a great deal taller."}},sights:[{who:"alma",room:"balcony",yaw:Math.PI/2+.06,pitch:-.02,fov:70,gives:"beam"}],lines:[{id:"p6",by:"perla",text:"Don Vicente shook hands in the lobby until one, and then he went up to the balcony. He always sat alone. He was there from a quarter past, and he was there when I found him.",claim:[{who:"arnaiz",t:[0],room:"lobby"},{who:"arnaiz",t:[1,2,3,4],room:"balcony"}]},{id:"p1",by:"perla",text:"I was on the door in the lobby at one. From a quarter past until after half past I stood at the back of the stalls with my torch. At two I took the coffee up to the balcony.",claim:[{who:"perla",t:[0],room:"lobby"},{who:"perla",t:[1,2],room:"auditorium"},{who:"perla",t:[4],room:"balcony"}]},{id:"p2",by:"perla",text:"At half past one Miss Alma walked through the light, up in the balcony. I saw her shadow on the screen, with that hat. Everybody saw it.",claim:[{who:"alma",t:[2],room:"balcony"}]},{id:"p3",by:"perla",text:"At a quarter to two I went out to the lobby. Mr. Crisol was there, all by himself, breathing hard. He asked me for a match. He does not smoke.",claim:[{who:"perla",t:[3],room:"lobby"},{who:"leandro",t:[3],room:"lobby"}]},{id:"p2b",by:"perla",need:"break:p2",text:"It was a hat, then. I saw a hat. I never saw her face, and I said her name to a policeman."},{id:"d1",by:"leandro",text:"I sat in the third row of the stalls from the first frame to the last. One does not walk out of one's own picture.",claim:[{who:"leandro",t:[0,1,2,3,4],room:"auditorium"}]},{id:"d2",by:"leandro",text:"Of course it was Alma in the balcony. I directed that walk for eleven weeks. I would know it from the shadow of her shoes.",claim:[{who:"alma",t:[2],room:"balcony"}]},{id:"d1b",by:"leandro",need:"break:d1",text:"I went out to the lobby at half past one, for some air, and I stayed there until almost two. I could hear him breathing up in that balcony. Before that I was in my seat.",claim:[{who:"leandro",t:[2,3],room:"lobby"},{who:"leandro",t:[0,1,4],room:"auditorium"}]},{id:"d3",by:"leandro",need:"break:d1b",text:"Yes, I was behind the screen at a quarter past one. I wanted to watch it from the back. It is the same picture, you know, only the other way round. I was in my seat at the beginning and at the end.",claim:[{who:"leandro",t:[1],room:"backstage"},{who:"leandro",t:[0,4],room:"auditorium"}]},{id:"d4",by:"leandro",need:"break:d2",text:"So she is short. Everybody is short to me."},{id:"a1",by:"alma",text:"I saw the beginning from the stalls. From a quarter past until nearly two I was in the lobby with a cigarette. I cannot bear to watch myself.",claim:[{who:"alma",t:[0],room:"auditorium"},{who:"alma",t:[1,2,3],room:"lobby"}]},{id:"a2",by:"alma",text:"That hat belongs to the picture. It lives in the trunk behind the screen. I have not put it on since March."},{id:"a4",by:"alma",text:"I watched the first reel from the stalls, and I was back in them by two. I was sitting there when Perla started to scream.",claim:[{who:"alma",t:[0,4],room:"auditorium"}]},{id:"a1b",by:"alma",need:"break:a1",text:"I was in the lobby at a quarter past, and then I went up to the booth. Gregorio is my husband. My contract says I am not allowed to have one. I was still up there when the sound failed.",claim:[{who:"alma",t:[1],room:"lobby"},{who:"alma",t:[2,3],room:"booth"}]},{id:"g1",by:"gorio",text:"I was in the booth from the first reel to the last. Two machines, and a change every eleven minutes. You cannot leave them.",claim:[{who:"gorio",t:[0,1,2,3,4],room:"booth"}]},{id:"g3",by:"gorio",text:"The hat? I saw it from behind. I saw the light go dark at the bottom edge, right outside my window. Whoever it was, they had to stoop to get out from under the beam."},{id:"g1b",by:"gorio",need:"break:g1",text:"I joined two reels so that I could sit down for twenty minutes with my wife. I was in the booth, all but once.",claim:[{who:"gorio",t:[0,1,2,4],room:"booth"}]},{id:"g2",by:"gorio",need:"break:g1",text:"At a quarter to two the horn behind the screen went dead, and I ran down to kick it. I left nitrate film running with only Alma to watch it. They would take my licence for that.",claim:[{who:"gorio",t:[3],room:"backstage"}]}],breaks:[{line:"a1",with:["p3","ring"],say:[{who:"you",text:"Perla was in the lobby at a quarter to two. She met Mr. Crisol there. She did not meet you."},{who:"alma",mood:"worry",text:"I may have stepped outside."},{who:"you",text:"There is a ring on a nail in the projection booth. I think it is your size."},{who:"alma",mood:"sad",text:"Please do not let them photograph it."}]},{line:"d1",with:["p3"],say:[{who:"you",text:"Perla met you in the lobby at a quarter to two. You asked her for a match."},{who:"leandro",mood:"anger",text:"Then I asked her for a match."},{who:"you",text:"You said you never left your seat."},{who:"leandro",text:"I said one does not. I did not say one did not."}]},{line:"g1",with:["spool"],say:[{who:"you",text:"There are two reels on this spool. You gave yourself twenty-two minutes."},{who:"gorio",mood:"shock",text:"You know how to read a spool?"},{who:"you",text:"I know what it looks like when somebody builds himself a little time."},{who:"gorio",mood:"sad",text:"We have been married since April. We have had about six hours of it."}]},{line:"p2",with:["beam"],say:[{who:"you",text:"I stood in the last row, where you say she stood. The light goes over her head, Perla. By the width of a hand."},{who:"perla",mood:"shock",text:"But I saw the hat."},{who:"you",text:"You did. You saw a hat on somebody tall."}]},{line:"d2",with:["beam","p2b"],say:[{who:"you",text:"Alma could stand in that row all night and never touch the light. She is not tall enough."},{who:"leandro",mood:"worry",text:"With heels..."},{who:"you",text:"I measured with heels. How tall are you, Mr. Crisol?"}]},{line:"d1b",with:["chalk"],say:[{who:"you",text:"There is a long, narrow shoe in the white dust behind the screen. Hold up your foot, please."},{who:"leandro",mood:"shock",text:"This is absurd."},{who:"you",text:"It is in the welt of your shoe. You have walked it all over the theatre."}]}],hints:[{until:Pe("a1"),say:["Two people say they were in the lobby at 1:45. Only one of them was seen.","Perla met Leandro there, alone.","Challenge Alma's first line with what Perla said about Mr. Crisol and the match."]},{until:Pe("d1"),say:["The director says he never left his seat.","Perla saw him somewhere else.","Challenge Leandro's first line with Perla's story about the match."]},{until:Pe("g1"),say:["The projectionist says he could not leave. Is that true?","Look at the spool on the bench in the booth.","Challenge Gorio's first line with the spool that is too full."]},{until:$n("beam"),say:["Everybody says it was Alma in the balcony. Put her there.","Stand in her place and look for the beam.",'Place Alma in the balcony at 1:30, tap her figure, and choose "Stand here".']},{until:i=>i.s.broken.includes("p2")||i.s.broken.includes("d2"),say:["The light goes over Alma's head.","Then the shadow was not hers.",`Challenge Perla's line about the shadow, or Leandro's, with "Over her head".`]},{until:Pe("d1b"),say:["The hat came out of a trunk. Who went to get it?","Look at the floor behind the screen.","Challenge Leandro's story about the lobby with the white footprints."]},{until:Mi,say:["Put the tallest person in the house in the balcony, and look at his head.","Leandro went behind the screen before half past one, and he was out of breath in the lobby after it.","Leandro: auditorium, backstage, balcony, lobby, auditorium. Alma: auditorium, lobby, booth, booth, auditorium. Gorio is behind the screen at 1:45. Perla: lobby, auditorium, auditorium, lobby, balcony. Arnaiz: lobby, then the balcony."]},{until:i=>i.s.done,say:["What was going to happen in the morning?","The weapon and the disguise came out of the same box. The reason is on the ticket desk.","Leandro, with the hatpin, because Arnaiz had sold the picture to be destroyed."]}],accuse:{who:{answer:"leandro"},how:{q:"with",answer:"pin",opts:{pin:"a hatpin",shears:"the film shears",rope:"a stage rope",coffee:"a poisoned coffee"}},why:{q:"because",answer:"silver",opts:{silver:"Arnaiz had sold the picture to be destroyed",marry:"Arnaiz had forbidden a marriage",fired:"Arnaiz was going to give the picture to another director",fake:"Arnaiz had found the joined reels"}}},reveal:[{t:0,room:"lobby",text:"In the lobby, Arnaiz leaves a bill of sale on the ticket desk. He does not think anybody will read it."},{t:1,room:"backstage",x:{ty:1.8},text:"Leandro has read it. He goes behind his own picture and opens the costume trunk."},{t:2,room:"booth",wear:["leandro","hat",1.7],text:"In the booth a married couple is sitting very still, listening to reel five."},{t:2,room:"balcony",az:.1,wear:["leandro","hat",1.7],text:"In the last row of the balcony, a tall man in a lady's hat forgets how high the light is."},{t:2,room:"balcony",az:.35,z:.8,wear:["leandro","hat",1.7],down:["arnaiz"],fx:"blow",text:"It makes almost no sound at all. On the screen, a shadow goes by, and everybody below thinks of Alma."},{t:3,room:"lobby",text:"He had tried to frame the only person in the picture he admired. He needed a match, he said. His hands wanted something to do."}],close:[{who:"tomas",text:"The refinery's truck came at eight this morning. I told the driver the negative is evidence. I expect it will be evidence for a very long time."},{who:"you",text:"And Alma's contract?"},{who:"tomas",text:"It was with Arnaiz. He is not in a position to object. They have taken the ring off the nail."}]};var Qf={id:4,title:"The Ship Turns Round",place:"S.S. Do\xF1a Isidra, Manila Bay",date:"Friday, 19 November 1937",times:["1:00","1:30","2:00","2:30","3:00"],mins:[60,90,120,150,180],victim:"julian",amb:{rain:0,sea:.6},music:"sea",brief:[{who:"tomas",text:"The Do\xF1a Isidra lay at anchor in the bay last night, waiting for a berth. Sometime before dawn Don Julian Ledesma went over the stern. He grew sugar. He grew a great deal of sugar."},{who:"tomas",text:"A nun heard the splash at three o'clock exactly. Nuns own good watches. And at three o'clock, everybody who might have wanted him dead was sitting in the saloon playing cards."},{who:"you",text:"Everybody?"},{who:"tomas",text:"I know. It is a beautiful alibi. I have been looking at it all day and I cannot find the door."}],people:{julian:{name:"Julian",full:"Don Julian Ledesma",job:"Sugar planter. Dead."},ramon:{name:"Ram\xF3n",full:"Ram\xF3n Esguerra",job:"His secretary",deny:["I am afraid that does not add up, miss.","I keep accounts for a living. You have carried a figure wrong.","I do not follow you."]},beatriz:{name:"Beatriz",full:"Beatriz Ledesma",job:"His wife",fem:1,deny:["You are very young to be so suspicious.","I do not see why I should answer that.","No. Try again."]},lucas:{name:"Lucas",full:"Lucas Abad",job:"First mate",deny:["You have not spent much time on ships.","That is not how it works out here.","No, miss. Wrong end of the rope."]},pilar:{name:"Sor Pilar",full:"Sor Pilar",job:"Nursing sister, passenger",fem:1,deny:["My child, that is not a contradiction.","I have told you the truth as I have it.","Look again. Patience is a virtue and it is also useful."]}},truth:{julian:["saloon","cabina","deck","sea","sea"],ramon:["saloon","cabinb","deck","saloon","saloon"],beatriz:["cabina","cabina","bridge","saloon","saloon"],lucas:["bridge","hold","bridge","hold","deck"],pilar:["cabinc","cabinc","cabinc","saloon","cabinc"]},given:{julian:[null,null,null,null,"sea"]},deadFrom:3,evidence:{drift:{name:"Where he was found",text:"His hat and then Don Julian, on the rocks at the river mouth. The incoming tide carried him toward the city. Once the tide turns, it runs the other way, and anything that goes over the side is taken out to sea."},handle:{name:"A winch handle",text:"Two feet of iron, hanging on its hook by the stern rail. One end is thick with grey grease. The other end has been wiped very clean."},cuff:{name:"A shirt in the washbasin",text:"Soaking in cold water in Ram\xF3n's cabin. There is grey grease on the right cuff that will not come out. The only grease like it on this ship is on the stern winch."},telegram:{name:"A telegram from the bank",text:`"PLEASE CONFIRM YOUR SIGNATURE ON SALE OF HACIENDA. SECOND REQUEST." It is addressed to Don Julian. It was in his secretary's writing case, and it has been opened.`},valise:{name:"A lady's suitcase",text:"Packed for a week, by somebody who folds beautifully. It is under the chart table on the bridge, where no passenger should be."},crate:{name:"A gap in the cigars",text:"Crates of cigars that are not on the cargo list, chalked one to ten. Number ten is gone. There is fresh straw all the way up the ladder."},score:{name:"The score sheet",text:"Two columns, B and R. The first hand is marked half past two, and they played without a break until after three."},porthole:{name:"What Ram\xF3n saw",sight:1,text:"At two o'clock his porthole looks out on open water and one lighthouse. There is no city in it. The city was on the other side of the ship, until the tide turned her round at a quarter past two."}},sights:[{who:"ramon",room:"cabinb",t:2,yaw:Math.PI+.02,pitch:-.02,fov:56,gives:"porthole"}],lines:[{id:"s1",by:"pilar",text:"I sat up with a sick child in my cabin. I left him once, at half past two, to fetch hot water from the saloon.",claim:[{who:"pilar",t:[0,1,2,4],room:"cabinc"},{who:"pilar",t:[3],room:"saloon"}]},{id:"s2",by:"pilar",text:"The se\xF1ora and the secretary were playing cards there. He dealt very badly. His hair was wet, and it had not rained since midnight.",claim:[{who:"beatriz",t:[3],room:"saloon"},{who:"ramon",t:[3],room:"saloon"}]},{id:"s3",by:"pilar",text:"At three o'clock there was a great splash from the stern. That was poor Don Julian going into the water. I said a prayer, and then I looked at my watch, in that order.",claim:[{who:"julian",t:[3],room:"deck"}]},{id:"s3b",by:"pilar",need:"break:s3",text:"Then he was already in the water when I was saying good evening to them. He was there by half past two. God forgive me, I wished them luck.",claim:[{who:"julian",t:[3],room:"sea"}]},{id:"r1",by:"ramon",text:"I said good night to Don Julian in the saloon at one. By half past I was in my cabin, and I stayed there until I joined the se\xF1ora for cards.",claim:[{who:"ramon",t:[0],room:"saloon"},{who:"julian",t:[0],room:"saloon"},{who:"ramon",t:[1,2],room:"cabinb"}]},{id:"r2",by:"ramon",text:"At two o'clock I was at my porthole, looking at the lights of the city. You could see the whole of Dewey Boulevard. I remember thinking how close it seemed.",claim:[{who:"ramon",t:[2],room:"cabinb"}]},{id:"r3",by:"ramon",text:"And when he went over, at three, I was in the saloon with a pair of queens in my hand. I had been there since half past two. Ask the se\xF1ora. Ask the nun.",claim:[{who:"ramon",t:[3,4],room:"saloon"}]},{id:"r2b",by:"ramon",need:"break:r2",text:"Then I saw them later, when I went back to change my shirt. One gets tired. One confuses the hour."},{id:"r1b",by:"ramon",need:"break:r1",text:"We did say good night at one, and I was in my cabin at half past. That much is true. At two I went aft for some air. Don Julian was at the rail. We talked about sugar, and I left him there in perfect health.",claim:[{who:"ramon",t:[0],room:"saloon"},{who:"julian",t:[0],room:"saloon"},{who:"ramon",t:[1],room:"cabinb"},{who:"ramon",t:[2],room:"deck"},{who:"julian",t:[2],room:"deck"}]},{id:"b1",by:"beatriz",text:"I was asleep in our cabin from one o'clock. I woke a little after two, and could not find my husband, and went to look for him in the saloon.",claim:[{who:"beatriz",t:[0,1,2],room:"cabina"}]},{id:"b2",by:"beatriz",text:"Julian came down to the cabin at half past one, smelling of cigars. He said he had business on deck. Those are the last words he said to me. Business on deck.",claim:[{who:"julian",t:[1],room:"cabina"}]},{id:"b3",by:"beatriz",text:"Ram\xF3n offered me a game. We played from half past two until we heard the shouting. I lost eleven pesos.",claim:[{who:"beatriz",t:[3,4],room:"saloon"},{who:"ramon",t:[3,4],room:"saloon"}]},{id:"b1b",by:"beatriz",need:"break:b1",text:"At two I was on the bridge with my suitcase, asking Mr. Abad to put me ashore in the launch. I was leaving my husband. He had simply not been told yet.",claim:[{who:"beatriz",t:[2],room:"bridge"},{who:"lucas",t:[2],room:"bridge"},{who:"beatriz",t:[0,1],room:"cabina"}]},{id:"m1",by:"lucas",text:"I had the bridge from midnight until four. Alone. That is what a watch is.",claim:[{who:"lucas",t:[0,1,2,3,4],room:"bridge"}]},{id:"m2",by:"lucas",text:"We lay to one anchor. A ship at anchor always points into the current. At a quarter past two the tide turned, and she swung right round to face the other way. Passengers never notice."},{id:"m1b",by:"lucas",need:"break:m1",text:"I was down in the hold at half past one, and again at half past two, moving cigars that nobody has declared. The rest of the time I was on the bridge where I belong. Well. Until three.",claim:[{who:"lucas",t:[1,3],room:"hold"},{who:"lucas",t:[0,2],room:"bridge"}]},{id:"m3",by:"lucas",need:"break:m1",text:"At three I saw a customs launch, and I put the last crate over the stern. It made a noise like the end of the world. There was nobody else on that deck.",claim:[{who:"lucas",t:[4],room:"deck"}]}],breaks:[{line:"m1",with:["crate","valise","b1b"],say:[{who:"you",text:"There is a lady's suitcase on your bridge, and a crate missing from your hold. You have had a busy watch for a man alone."},{who:"lucas",mood:"worry",text:"Is this about the cigars or about the lady?"},{who:"you",text:"It is about the noise at three o'clock."},{who:"lucas",mood:"sad",text:"Ah. Then it is about the cigars."}]},{line:"b1",with:["valise"],say:[{who:"you",text:"Your suitcase is on the bridge. It is packed for a week."},{who:"beatriz",mood:"shock",text:"He promised he would bring it down."},{who:"beatriz",mood:"sad",text:"Eleven years. I was going to leave a letter. I had got as far as his name."}]},{line:"s3",with:["drift","m3"],say:[{who:"you",text:"Sister, he was found at the river mouth. The tide that carries things there stopped at a quarter past two."},{who:"pilar",text:"But I heard him fall. At three."},{who:"you",text:"You heard something fall. He had been in the water for most of an hour."},{who:"pilar",mood:"shock",text:"I prayed for a box?"}]},{line:"r2",with:["porthole"],near:{m2:"The ship turned round at a quarter past two. So what was outside his porthole at two o'clock? I should go and look."},say:[{who:"you",text:"I stood at your porthole, at two o'clock. There is no city in it."},{who:"ramon",mood:"sly",text:"I assure you there is. I was looking at it an hour ago."},{who:"you",text:"Yes. Now there is. The ship turned round at a quarter past two. Nobody told you, because nobody ever thinks to tell the passengers."},{who:"ramon",mood:"shock",text:"The ship did what?"}]},{line:"r1",with:["cuff"],say:[{who:"you",text:"There is grease from the stern winch on your shirt. You have been trying to wash it out."},{who:"ramon",mood:"worry",text:"I brushed against something in the dark."},{who:"you",text:"In your cabin?"}]}],hints:[{until:Pe("b1"),say:["There is something on the bridge that does not belong to a sailor.","Look under the chart table.","Challenge Beatriz's first line with the suitcase."]},{until:Pe("m1"),say:["The mate says he was alone on the bridge all night. Somebody else says otherwise.","Look at the crates in the hold, too.","Challenge Lucas's first line with the missing crate or the suitcase."]},{until:Pe("s3"),say:["The splash at three was real. But was it Don Julian?","Look at where he was found, in the water under the stern.","Challenge Sor Pilar's line about the splash with where he was found."]},{until:$n("porthole"),say:["Ram\xF3n remembers a view. Go and look at it.","Lucas says the ship turned round at a quarter past two. What was in that porthole before it did?",'Place Ram\xF3n in his cabin at 2:00, tap his figure, and choose "Stand here".']},{until:Pe("r2"),say:["He described the right view for the wrong hour.","At two o'clock there was only a lighthouse.","Challenge Ram\xF3n's line about the city lights with what he saw."]},{until:Pe("r1"),say:["If he was not in his cabin at two, where was he?","Something is soaking in his washbasin.","Challenge Ram\xF3n's first line with the shirt."]},{until:Mi,say:["He died before the ship turned. So where was everybody at two o'clock, not at three?","At 2:00: two people on the stern deck, two on the bridge, one with the child. At 2:30 Don Julian is already in the water.","Julian: saloon, his cabin, deck, water, water. Ram\xF3n: saloon, his cabin, deck, saloon, saloon. Beatriz: her cabin, her cabin, bridge, saloon, saloon. Lucas: bridge, hold, bridge, hold, deck. Sor Pilar is in her cabin except at 2:30."]},{until:i=>i.s.done,say:["Who had a reason to be afraid of a letter from a bank?","The grease on the cuff matches one thing on that deck.","Ram\xF3n, with the winch handle, because he had forged the sale of the hacienda."]}],accuse:{who:{answer:"ramon"},how:{q:"with",answer:"handle",opts:{handle:"a winch handle",cane:"his own cane",bottle:"a bottle from the saloon",rope:"a length of anchor rope"}},why:{q:"because",answer:"forge",opts:{forge:"Don Julian was about to learn of a forged signature",leave:"Don Julian would not let his wife leave",cigars:"Don Julian had found the cigars",love:"of a love affair with Beatriz"}}},reveal:[{t:1,room:"cabinb",text:"Half past one. Ram\xF3n has read the second telegram. There will not be a third. There will be a lawyer."},{t:2,room:"bridge",text:"On the bridge, a wife is asking for a boat. Nobody is watching the stern."},{t:2,room:"deck",az:.2,text:"Don Julian has business on deck. He has asked his secretary to come and explain his own signature to him."},{t:2,room:"deck",az:-.1,pos:{julian:"sea"},down:["julian"],fx:"blow",text:"The tide is still coming in. It takes him toward the city, without a sound anybody hears."},{t:3,room:"saloon",text:"At a quarter past two the ship turns round. By half past, Ram\xF3n is dealing cards, with his back to a view that is no longer there."},{t:4,room:"deck",fx:"splash",text:"And at three, a box of cigars goes over the stern and gives a murderer an alibi he never thought to ask for."}],close:[{who:"tomas",text:"He asked me how a ship can turn round without anybody feeling it. I told him to ask his employer."},{who:"tomas",text:"Remedios. There is something else. It is not about this case."},{who:"you",text:"You have been carrying that envelope since you came in. I did notice."}]};var tp={id:5,title:"How Tall You Were",place:"The house of Mariano Alcaraz, Paete",date:"Monday, 15 May 1922",times:["3:00","3:15","3:30","3:45","4:00"],mins:[180,195,210,225,240],victim:"mariano",amb:{rain:0,crickets:.45},music:"home",brief:[{who:"you",text:"This is the first model I ever wanted to build, and the only one I did not need measurements for."},{who:"tomas",text:"I have the court record. Nobody in it is under oath to you, but you can put their words against each other just the same. Most of them are in here twice."},{who:"tomas",text:"Mariano Alcaraz, santo carver. Struck down in his own workshop, on the morning of the feast of San Isidro. His assistant was convicted on the word of one witness."},{who:"you",text:"She was eight."}],people:{mariano:{name:"Mariano",full:"Mariano Alcaraz",job:"Santo carver. Your father."},remy:{name:"Remy",full:"Remedios, aged eight",job:"You. The witness",fem:1,never:1,mood:"worry",deny:["I do not know. I do not know.","That is not what I saw.","Can I go back to Tiya now?"]},isidro:{name:"Isidro",full:"Isidro Luna",job:"Your father's assistant",deny:["It is all in what I told them, miss.","I have only the one story. It does not change.","No. That part is true as well."]},charing:{name:"Charing",full:"Tiya Charing",job:"Your aunt",fem:1,deny:["I told them what I heard, hija.","That is not it.","I was making rice cakes. What do I know about that?"]},severo:{name:"Severo",full:"Severo Paz",job:"Antique dealer. Your godfather",mood:"sad",deny:["You are tired, hija.","These are old papers. They will not make you happy.","Why would you want to do this to yourself?"]},santo:{name:"The saint",full:"San Isidro Labrador",job:"Molave wood, painted. Life size",never:1,mute:1}},truth:{mariano:["workshop","workshop","workshop","workshop","workshop"],remy:["loft","loft","loft","stairs","kitchen"],isidro:["yard","workshop","landing","landing","yard"],charing:["kitchen","loft","kitchen","kitchen","kitchen"],severo:["landing","store","workshop","store","yard"],santo:["yard","workshop","workshop","workshop","workshop"]},given:{mariano:[null,null,null,"workshop","workshop"]},deadFrom:3,evidence:{rain:{name:"Rain in the paint",text:"There are raindrops dried into the saint's green paint. The parish log says it rained that night from ten past three until twenty-five past, and at no other time. He was outdoors when it began, and he was carried in."},weave:{name:"A smear with a weave in it",text:"Somebody brushed against the saint while he was still wet, and the cloth left its print in the paint. It is very fine. It is pi\xF1a, pineapple silk. Isidro owned two shirts, and both of them were sacking."},gouge:{name:"Your father's gouge",text:"The wide one. It was under the bench. In the court record it is called a chisel. You have one just like it on your own bench, and you have never liked to pick it up."},virgin:{name:"An ivory face",text:"The Virgin from the parish church, two hundred years old, in a box of straw in your father's storeroom. There is one exactly like it on the altar. He had been asked to make a copy. Nobody had told him why."},receipt:{name:"A receipt",text:"Made out to a collector in San Francisco, for one ivory Virgin, seventeenth century. Received with thanks, S. Paz. It is dated a week before the feast."},ferry:{name:"The boatman's book",text:'He died in April. His daughter found this and sent it to the prison. "S. Paz, one passenger, landed ten to three." And under it: "Isidro here from half past three till near four, helping me bail."'},child:{name:"How tall you were",sight:1,text:"From here, at that height, the curtain cuts him off at the neck. A green shirt. A hand on a heart. A long handle. He does not move. You say his name and he does not move."}},sights:[{who:"remy",room:"stairs",t:3,yaw:-Math.PI/2+.05,pitch:.03,fov:58,gives:"child",also:{santo:"workshop"},miss:"You can see under the curtain from here. Your father is on the floor. But somebody else was standing in that room, and he is not in your model yet."}],lines:[{id:"y1",by:"remy",text:"I was in bed. Tiya came and put me back in bed. Then I heard Papa shout, and then I did not hear him, and I came down the stairs.",claim:[{who:"remy",t:[0,1,2],room:"loft"},{who:"remy",t:[3],room:"stairs"}]},{id:"y2",by:"remy",text:"Papa was on the floor and Isidro was standing by him. He had his green shirt on. I said his name and he did not move. He just stood there.",claim:[{who:"isidro",t:[3],room:"workshop"}]},{id:"y3",by:"remy",text:"I ran up to the kitchen to get Tiya.",claim:[{who:"remy",t:[4],room:"kitchen"}]},{id:"y2b",by:"remy",need:"break:y2",text:"I saw a green shirt, and a hand, and a handle. I said the name I knew. It was his name, too. San Isidro.",claim:[{who:"santo",t:[3,4],room:"workshop"}]},{id:"s1",by:"isidro",text:"At three I was in the yard with the saint, waiting for him to dry. When the rain came I carried him in and stood him by the curtain. Mang Mariano was at his bench the whole time, telling me not to chip the toes.",claim:[{who:"isidro",t:[0],room:"yard"},{who:"santo",t:[0],room:"yard"},{who:"isidro",t:[1],room:"workshop"},{who:"santo",t:[1,2],room:"workshop"},{who:"mariano",t:[0,1],room:"workshop"}]},{id:"s2",by:"isidro",text:"Then I went down to the landing, to help the boatman. I was there from half past three until nearly four. He told the court he could not remember. He did not look at me when he said it.",claim:[{who:"isidro",t:[2,3],room:"landing"}]},{id:"s3",by:"isidro",text:"When I came back up to the yard they were already shouting, and the little one was pointing at me.",claim:[{who:"isidro",t:[4],room:"yard"}]},{id:"c1",by:"charing",text:"I was in the kitchen from two o'clock, making rice cakes for the feast. I left it once, at a quarter past three, when the rain woke the child. I lay down with her until it stopped.",claim:[{who:"charing",t:[0,2,3,4],room:"kitchen"},{who:"charing",t:[1],room:"loft"}]},{id:"c2",by:"charing",text:"At half past three there were two men talking in the workshop, under my feet. One of them was Mariano. He laughed at something. He had a terrible laugh.",claim:[{who:"mariano",t:[2],room:"workshop"}]},{id:"c3",by:"charing",text:"The other one had shoes on. I told them that. I told them Isidro goes barefoot. They said thank you, se\xF1ora, and they did not write it down."},{id:"v1",by:"severo",text:"I came across the lake for the feast. My boat landed just before four, and I walked up to the yard and heard the screaming. If I had only come an hour sooner.",claim:[{who:"severo",t:[4],room:"yard"},{who:"severo",t:[3],room:"landing"}]},{id:"v2",by:"severo",text:"Isidro was a strong boy. He carried that saint in out of the rain by himself, wet paint and all, and never left a thumbprint on it. Such a waste."},{id:"v1b",by:"severo",need:"break:v1",text:"I came early. I went into the storeroom to look at some pieces, and I stayed there. I did not want to disturb him at his work. When I heard the screaming I went out to the yard.",claim:[{who:"severo",t:[0],room:"landing"},{who:"severo",t:[1,2,3],room:"store"},{who:"severo",t:[4],room:"yard"}]},{id:"v3",by:"severo",need:"break:v1b",text:"He laughed at me. I offered him more money than he had ever seen, and he laughed, and he said he would tell the bishop at breakfast. I went back to the storeroom after. I stood in the dark and listened to you come down the stairs. Then I went out to the yard and shouted with the others.",claim:[{who:"severo",t:[0],room:"landing"},{who:"severo",t:[4],room:"yard"},{who:"severo",t:[1,3],room:"store"},{who:"severo",t:[2],room:"workshop"}]}],breaks:[{line:"y2",with:["child"],near:{s1:"If Isidro is telling the truth, there was somebody else by that curtain. I have to go back down those stairs and look.",rain:"The saint was wet, and he was brought indoors. He was standing in that room. I have to go back down those stairs and look."},say:[{who:"you",text:"I was eight. I came up to his belt."},{who:"you",text:"There was a curtain in that doorway. I never told them about the curtain. Nobody asked me."},{who:"tomas",text:"What did you see, Remedios?"},{who:"you",text:"A man in a green shirt who did not move when I called him. Because he was made of wood."},{who:"you",text:"They asked me who it was, and I said Isidro. And it *was*."}]},{line:"v2",with:["v1","s1","rain"],say:[{who:"you",text:"Ninong. It rained from ten past three until twenty-five past. You say your boat came in just before four."},{who:"severo",mood:"calm",text:"Yes, hija?"},{who:"you",text:"Then how do you know who carried the saint in?"},{who:"severo",mood:"worry",text:"I suppose somebody told me."},{who:"you",text:"Isidro told them. Nobody believed him. You are the only other person who ever said it."}]},{line:"v1",with:["ferry"],say:[{who:"you",text:"The boatman wrote things down. He landed you at ten minutes to three."},{who:"severo",mood:"shock",text:"He told me he had burned that book."},{who:"you",text:"You paid him to. I expect he thought about it for fifteen years."}]},{line:"v1b",with:["weave","c3"],say:[{who:"you",text:"You were not in the storeroom at half past three. You were in the workshop, in your good shoes, and you brushed against the saint. He was still wet."},{who:"you",text:"It is pi\xF1a. You have worn pi\xF1a every day of my life."},{who:"severo",mood:"sad",text:"I raised you. I paid for your school. I brought you coffee this morning."},{who:"you",text:"Yes. You did."}]}],hints:[{until:$n("child"),say:["You have stood where everybody else stood. Now do it for yourself.","Put yourself at the foot of the stairs at 3:45. You will need the saint in the workshop, too.",'Place the child at the foot of the stairs and the saint in the workshop at 3:45. Tap the child, and choose "Stand here".']},{until:Pe("y2"),say:["What were you too small to see?","The man in the green shirt did not move.",'Question yourself. Challenge the line about Isidro with "How tall you were".']},{until:Pe("v1"),say:["Who else was in that house, and when did he really arrive?","Look at the book on the crate at the boat landing.","Challenge Severo's first line with the boatman's book."]},{until:Pe("v1b"),say:["He says he stayed in the storeroom. Somebody in good clothes stood next to the saint.","Look at the doorway beside the saint, in the workshop.","Challenge Severo's new line with the weave in the paint, or with what Tiya Charing heard."]},{until:Mi,say:["There are six pieces this time. One of them cannot walk.","Isidro was telling the truth. Every word of it.","The saint: yard, then the workshop from 3:15. Isidro: yard, workshop, landing, landing, yard. Severo: landing, storeroom, workshop, storeroom, yard. Charing is in the sleeping room at 3:15. The child: bed, bed, bed, stairs, kitchen. Mariano never leaves the workshop."]},{until:i=>i.s.done,say:["There is a box of straw in the storeroom, and a receipt beside it.","Your father had been asked to make a copy, and he had worked out why.","Severo Paz, with your father's gouge, because he had sold the church's ivory."]}],accuse:{who:{answer:"severo"},verb:"killed my father",how:{q:"with",answer:"gouge",opts:{gouge:"his own gouge",spade:"the saint's spade",mallet:"a wooden mallet",lamp:"the lamp from the bench"}},why:{q:"because",answer:"ivory",opts:{ivory:"he had found out that the church's ivory was sold",debt:"he owed money on the house",saint:"of a quarrel over who had carved the saint",wages:"he had refused to pay an assistant"}}},reveal:[{t:0,room:"landing",text:"Ten minutes to three. A boat comes in out of the dark, and a man in a good shirt steps over the side."},{t:1,room:"workshop",text:"It begins to rain. Isidro carries San Isidro in from the yard, and stands him by the curtain to finish drying."},{t:1,room:"store",text:"In the storeroom, Severo finds the real Virgin. My father had taken her back. He meant to return her in the morning."},{t:2,room:"workshop",az:.2,text:"I heard him laugh. I was in bed, and I remember thinking that everything must be all right."},{t:2,room:"workshop",az:-.1,down:["mariano"],fx:"blow",text:"Severo steps back, into the saint, and the wet paint keeps a little piece of his sleeve."},{t:3,room:"stairs",down:["mariano"],az:.3,text:"And then I came down the stairs. I was eight. I was as tall as the handle of a door."},{t:3,room:"landing",down:["mariano"],text:"Isidro Luna was at the landing, up to his knees in the lake, helping an old man bail out a boat."}],close:[{who:"tomas",text:"He did not run. He put on his hat and asked me to let him finish his coffee. I did not let him."},{who:"you",text:"He chose this workshop for me. He chose the window. He used to say he liked to keep an eye on me."},{who:"tomas",text:"I have a paper that needs a judge, and the judge is awake. I woke him. Get your coat, Remedios."}]};ru();var au={};ks(au,{build:()=>J1,rooms:()=>$1,state:()=>Z1});Ln();Ls();uc();var Ke=2.65,ze=3.2,Me=Ke+.14,Be=Me*2,nt=-3.5,$1=[{id:"captain",name:"the captain's room",b:[nt,Be,-ze,2.28,Ke,ze],light:"#ffbd78",int:2.1,lamp:[1.1,2,1.5],spots:[[1.5,2.3,-.2],[1.75,1.5,-.4],[.9,2.8,.2]]},{id:"student",name:"Fidel's room",b:[nt+2.35,Be,-ze,2.28,Ke,ze],light:"#ffc98a",int:2.1,lamp:[1.2,1.9,1.3],spots:[[1.45,2.2,-.2],[.9,2.75,.2],[1.8,1.5,-.5]]},{id:"violeta",name:"Violeta's room",b:[nt+4.7,Be,-ze,2.3,Ke,ze],light:"#ffb8a0",int:2.1,lamp:[1.1,1.9,1.4],spots:[[1.5,2.2,-.2],[.9,2.7,.2],[1.8,1.5,-.4]]},{id:"sala",name:"the sala",b:[nt,Me,-ze,3.9,Ke,ze],light:"#ffc07a",int:2.4,lamp:[2,2,1.6],spots:[[2.5,2.3,-.1],[1.1,2.6,.3],[3.2,2.7,-.4],[3.1,1.4,-.3]],own:{milagros:[1.72,1.02,.1],fidel:[2.35,1.7,-2.6]}},{id:"azotea",name:"the azotea",b:[nt+3.97,Me,-ze,3.03,Ke,ze],light:"#7fb0c4",int:1.25,lamp:[1.6,2.3,2.2],spots:[[1.2,1.9,-1.2],[2.1,2.5,-.3],[1.5,2.8,.2]]},{id:"zaguan",name:"the zaguan",b:[nt,0,-ze,3.9,Ke,ze],light:"#ffb774",int:1.9,lamp:[2.1,2.2,1.9],spots:[[1.5,2.2,.1],[2.5,2.7,-.2],[1,2.8,.3]],own:{milagros:[2.55,1.75,.25]}},{id:"kitchen",name:"the kitchen",b:[nt+3.97,0,-ze,3.03,Ke,ze],light:"#ffab68",int:2.2,lamp:[1.5,2,1.6],spots:[[1.9,2.3,-.2],[1,2.5,.4],[2.5,2.7,-.3],[.8,1.5,.5]]}],oi={c:"#3f2416",c2:"#5d3721",pat:16,r:.5};function J1(i,t){let e=t.core,n=(g,m,x,v={})=>i.shell(g,{floor:{c:"#6d4426",c2:"#8d5c36",pat:1,r:.4},wall:{c:m,c2:x,pat:5,r:.7},edge:oi,ceil:"#5d452e",...v});n("captain","#5f7468","#71877a",{extL:1,backH:[[nt+.75,.8,.9,2]],frontH:[[nt+1.1,1.2,.8,2.1]],rH:[[-.6,.75,0,1.95]]}),n("student","#a98d5d","#bba070",{l:!1,backH:[[nt+2.35+1.5,.8,.9,2]],frontH:[[nt+3.5,1.2,.8,2.1]],rH:[[-.6,.75,0,1.95]]}),n("violeta","#9c6d7c","#b08391",{l:!1,extR:1,backH:[[nt+4.7+1.5,.8,.9,2]],frontH:[[nt+5.85,1.2,.8,2.1]]}),n("sala","#3f6b66","#4d7c75",{extL:1,floor:{c:"#5a2f1a",c2:"#7c4828",pat:1,r:.22},dado:{h:.8,c:"#4a2816",c2:"#63381f",pat:5,r:.4},rH:[[-1.55,1.5,.85,2.1,1]],frontH:[[nt+1.95,2.4,.8,2.1]],backH:[[nt+.8,.9,.85,2.1]]}),i.shell("azotea",{floor:{c:"#9c5138",c2:"#b5694a",pat:3,r:.4},edge:oi,back:!1,l:!1,r:!1,noFront:1,ceil:"#4a3a2a"}),i.shell("zaguan",{floor:{c:"#7d8178",c2:"#5d625b",pat:7,r:.5},wall:{c:"#a79c86",c2:"#837863",pat:7},edge:oi,extL:1,rH:[[-.95,.95,0,2.05]],frontH:[[nt+1.95,2,0,2.3]],ceil:"#4a3a2a"}),i.shell("kitchen",{floor:{c:"#7b4a33",c2:"#a8714e",pat:3,r:.6},wall:{c:"#b6a88a",c2:"#8f8165",pat:10},edge:oi,l:!1,extR:1,backH:[[nt+6.1,.9,1,1.9]],frontH:[[nt+5.5,1.3,.9,2]],ceil:"#4a3a2a"});let s=(g,m,x,v,A,_)=>e.at(g,m,x,v,A,_);for(let g of[nt+.75,nt+3.85,nt+6.2])Fi(e,g,Be+.9,-ze-.03,.8,1.1,.12);s(nt+.62,Be,-1.95,0,g=>{q.bed(g,"#d9dccf","#7a3a34",.9)}),s(nt+1.95,Be,-2.85,0,g=>q.cabinet(g,.6,1.5,.4)),s(nt+1.5,Be+1.55,-3.16,0,g=>{q.pic(g,.36,.46,"#b9a06a","#4a4a3a","#2c1a12")}),s(nt+2.05,Be+1.9,-3.12,1.2,g=>g.rod([0,-.25,0],[0,.3,0],.012,{c:Ut.steel,m:.9,r:.3})),s(nt+1.4,Be,-1.3,0,g=>q.rug(g,1.1,.8,"#4a5a4a","#b9a070")),s(nt+1.15,Be+Ke,-1.6,0,g=>q.bulb(g,.35)),s(nt+2.95,Be,-1.95,0,g=>q.bed(g,"#e1e0d4","#44618a",.9)),s(nt+4.05,Be,-2.8,0,g=>{q.table(g,.95,.5,.74),g.at(-.28,.74,0,.1,m=>q.book(m,"#37466b")),g.at(-.26,.78,.02,.4,m=>q.book(m,"#7a2b2b")),g.at(.1,.745,.06,0,m=>q.book(m,"#2f5146",1)),g.at(.36,.74,-.1,0,m=>q.candle(m,.1))}),s(nt+4,Be,-2.2,Math.PI-.2,g=>q.chair(g)),s(nt+4.45,Be+1.35,-3.05,0,g=>q.shelf(g,.5,.6,.2,2)),s(nt+3.5,Be+Ke,-1.7,0,g=>q.bulb(g,.35)),s(nt+5.32,Be,-1.95,0,g=>{q.bed(g,"#f0e4e0","#a8566a",.9),q.net(g,.9)}),s(nt+6.55,Be,-2.85,0,g=>{q.table(g,.7,.45,.74,he("#caa98a")),g.at(0,.74,0,0,m=>q.lampT(m,"#c06a7a"),.9),g.at(-.22,.745,.1,.3,m=>q.book(m,"#8a2b4a"))}),s(nt+6.05,Be,-1.15,0,g=>q.rug(g,1.1,.8,"#a8566a","#ecd3b0")),s(nt+6.6,Be,-2,-1.2,g=>q.chair(g)),s(nt+6,Be+Ke,-1.7,0,g=>q.pend(g,.3,"#f2c0b0",.15)),Fi(e,nt+.8,Me+.85,-ze-.03,.9,1.25,.15),s(nt+1.75,Me,-1.7,0,g=>{q.desk(g)}),s(nt+1.75,Me,-2.3,0,g=>q.chair(g)),s(nt+3.1,Me,-2.85,0,g=>q.cabinet(g,1.1,1.8,.42)),s(nt+2.2,Me+1.85,-3.16,0,g=>q.pic(g,.5,.62,"#7f8f72","#5a3a2a")),s(nt+.55,Me,-.75,.9,g=>{q.chair(g,he("#3a1c10"))}),s(nt+1.9,Me,-.9,0,g=>q.rug(g,2.2,1.1,"#6a2f2a","#c99a5a")),s(nt+.35,Me,-2.85,0,g=>q.plant(g,1.25,"#4f7d8a")),s(nt+2,Me+Ke,-1.5,0,g=>q.pend(g,.45,"#ffd08a",.22)),s(nt+1.28,Me+.785,-1.75,0,g=>q.lampT(g,"#2f6a58"));let r=nt+3.935;for(let g of[-1.93,-1.17])e.box(r,Me+.85,g,.03,1.25,.72,{c:"#fff",c2:"#3f2416",pat:6,e:0,b:.003,no:1}),i.glow=1;e.box(r,Me+.85,-1.55,.05,1.25,.05,{...oi,no:1}),La(e,"z",r,[-1.55,1.5,.85,2.1],Me),s(nt+5.5,Me,-3.1,0,g=>q.rail(g,3,.85,oi)),t.right.at(nt+6.96,Me,-1.6,Math.PI/2,g=>q.rail(g,3.1,.85,oi));for(let g of[nt+4.1,nt+5.5,nt+6.93])e.box(g,Me,-3.12,.1,Ke,.1,{...oi,no:1});t.right.box(nt+6.93,Me,-.06,.1,Ke,.1,{...oi,no:1}),s(nt+6.4,Me,-2.6,0,g=>q.jar(g,.62)),s(nt+6.55,Me,-1.9,0,g=>q.jar(g,.45,"#4f7d8a")),s(nt+4.4,Me,-2.75,0,g=>q.plant(g,1)),e.rod([nt+4.2,Me+2.1,-2.3],[nt+6.9,Me+2.05,-2],.007,{c:"#cfc7ae"}),[["#dfe2da",.7],["#a8c0c4",1.4],["#e6d9c0",2]].forEach(([g,m])=>s(nt+4.2+m,Me+1.35,-2.25+m*.1,.1,x=>x.box(0,0,0,.5,.72,.02,{c:g,pat:13,r:.95,no:1}))),s(nt+5,Me,-.55,.4,g=>q.bucket(g)),s(nt+.62,0,-2.05,Math.PI,g=>0);for(let g=0;g<9;g++)e.box(nt+.5+g*.3,0,-2.75,.32,.16+g*.285,.8,{c:"#5a3320",c2:"#7a4a2c",pat:16,r:.45,b:.01,no:g%2});s(nt+1.7,.2,-2.32,0,g=>{for(let m=0;m<9;m++)g.lathe(-1.2+m*.3,m*.285,0,[[.016,0],[.024,.3],[.014,.8]],{...oi,s:7,no:1});g.rod([-1.3,.74,0],[1.3,3.2,0],.028,oi)}),s(nt+.35,0,-.7,0,g=>q.crate(g,.55,.4,.45)),s(nt+3.45,0,-2.3,0,g=>q.barrel(g,.7)),s(nt+3.5,0,-.5,0,g=>q.plant(g,1.2,"#6a6f6b")),s(nt+2.1,Ke,-1.3,0,g=>{g.rod([0,0,0],[0,-.35,0],.008,{c:Ut.iron}),g.box(0,-.68,0,.2,.3,.2,{c:"#ffcf8a",e:1.1,no:1}),g.box(0,-.4,0,.26,.05,.26,{c:Ut.iron,no:1}),g.box(0,-.72,0,.24,.04,.24,{c:Ut.iron,no:1})}),s(nt+6.2,0,-2.85,0,g=>q.stove(g)),s(nt+4.55,0,-2.85,0,g=>q.shelf(g,.9,1.9,.3,4,he("#6b4429"),"pots")),s(nt+5.6,0,-1.55,0,g=>q.table(g,1.15,.7,.74,he("#8a6238"))),s(nt+5.35,.74,-1.6,0,g=>g.lathe(0,0,0,[[0,0],[.1,0],[.17,.09],[.15,.09],[.09,.02],[0,.02]],{c:"#dfe3dc",r:.3,no:1})),s(nt+6.65,0,-1.3,0,g=>q.jar(g,.7)),s(nt+5.3,Ke,-1.6,0,g=>q.bulb(g,.4)),Fi(e,nt+6.1,1,-ze-.03,.9,.9,.1),s(nt+4.35,0,-1.9,0,g=>q.stool(g,"#6b4429"),.75),i.clock(nt+2.25,Me+2.18,-3.12,0,.22).stop=80,i.evd("electric",nt+2.25,Me+2.18,-3.1,g=>g.box(0,-.3,0,.012,.1,.012,{c:"#222"}),{d:1.7,el:.05,cy:0}),i.evd("ledger",nt+2.05,Me+.79,-1.6,g=>g.at(0,0,0,-.15,m=>q.book(m,"#3a1f2a",1)),{d:1.5,el:.65}),i.evd("iron",nt+4.72,1.455,-2.83,g=>g.at(0,0,0,1.2,m=>q.iron(m)),{d:1.6,el:.1,cy:.08}),i.evd("candles",nt+5,0,-.75,g=>{g.at(0,0,0,.5,m=>m.box(0,0,0,.2,.07,.3,{c:"#a8402f",r:.8}));for(let m=0;m<7;m++)g.at(.22+m%3*.09,.014,-.1+m*.06,m*1.3,x=>x.rod([0,0,0],[.17,0,0],.012,{c:"#f2e9d0"}))},{d:1.9}),i.evd("letter",nt+5.9,.84,-2.68,g=>g.at(0,.02,0,.3,m=>{q.paper(m,.15,.1,"#d9c9a0"),m.box(.06,0,.03,.05,.006,.06,{c:"#1a1512",no:1})},1,.25),{d:1.3,el:.5}),i.evd("lamp",nt+2,0,-.85,g=>q.oil(g,0),{d:1.5,el:.25,cy:.15}),i.evd("slippers",nt+3.05,0,-.6,g=>{for(let m of[-.07,.07])g.at(m,0,0,m*2,x=>{x.ball(0,.012,0,[.045,.012,.11],{c:"#7a3a4a",r:.8}),x.ball(0,.035,.05,[.045,.025,.055],{c:"#c8a13a",r:.6})})},{d:1.4,cy:.03}),i.evd("boots",nt+1.3,Be,-2.72,g=>q.boots(g),{d:1.5,el:.25,cy:.15}),i.flood=i.pool(nt+1.95,.17,-ze/2,3.88,ze-.02,0,{a:.7});let a=(g,m,x,v,A,_,C=.08)=>i.facade(g,m,C,x,v,A,{b:0,no:1,..._}),o={c:"#8b8471",c2:"#6d6654",pat:7,r:.95},l={c:"#4f6a5c",c2:"#3f574b",pat:5,r:.7},c={c:"#d9cba4",r:.6},u=nt+3.5,f=nt+7;for(let[g,m]of[[nt-.1,nt+.95],[nt+2.95,u],[u,nt+4.85],[nt+6.15,f+.1]])a((g+m)/2,0,m-g,Ke+.1,.14,o);a(nt+1.95,2.3,2,.45,.14,o),a(nt+5.5,0,1.3,.9,.14,o),a(nt+5.5,2,1.3,.75,.14,o),a(nt+5.5,.9,1.3,1.1,.04,{c:"#ffb870",c2:"#2c1a12",pat:6,e:.5});for(let g of[nt+1.44,nt+2.46])a(g,0,1,2.3,.08,{c:"#4a2816",c2:"#63381f",pat:5,r:.5});for(let[g,m]of[[Me,Ke],[Be,Ke]]){for(let[x,v]of[[nt-.2,u],[u,f+.2]]){let A=(x+v)/2;a(A,g,v-x,.78,.12,l,.14),a(A,g+2.12,v-x,m-2,.12,l,.14),a(A,g+.78,v-x,1.34,.04,{c:"#ffbf80",c2:"#3f2416",pat:6,e:.55},.12),a(A,g+.76,v-x,.06,.2,c,.16),a(A,g+2.1,v-x,.06,.2,c,.16),a(A,g-.05,v-x,.1,.24,c,.14)}for(let x of[nt-.1,nt+1.15,nt+2.3,nt+4.7,nt+5.9,f+.1])a(x,g,.1,m+.1,.16,{c:"#3f2416",r:.5},.16)}let h=t.top,d=Be+Ke+.05,p=new Bn;p.moveTo(-ze/2-.7,0),p.lineTo(.1-ze*.12,1.35),p.lineTo(ze/2+.7,0),h.at(nt-.5,d,-ze/2,Math.PI/2,g=>g.at(0,0,0,0,m=>m.shape(p,8,{c:"#8a3a2a",c2:"#5d2a20",pat:18,r:.8}))),i.drops=Er(i,800,{a:.28})}function Z1(i,t){let e=t>=2;i.setClock(i.def.mins[t]),i.light(e?{captain:.05,student:.32,violeta:.05,sala:.035,zaguan:.1,kitchen:.34,azotea:.8}:{captain:1,student:1,violeta:1,sala:1,zaguan:1,kitchen:1,azotea:1}),i.flood.visible=e,i.key.intensity=e?215:430}var ou={};ks(ou,{build:()=>j1,onEnter:()=>tv,onLeave:()=>ev,rooms:()=>K1,state:()=>Q1});Ln();Ls();var ss=2.9,Ae=3.4,an=ss+.14,Oi=an+ss,ye=-4.15,K1=[{id:"booth",name:"the projection booth",b:[ye,an,-Ae,2.3,ss,Ae],light:"#ffb060",int:1.9,lamp:[.9,2.1,1.9],spots:[[1,2.5,.2],[1.6,2.7,-.3],[.55,2,.6]]},{id:"balcony",name:"the balcony",b:[ye+2.37,an,-Ae,2.1,ss,Ae],light:"#c98a6a",int:1,lamp:[1.2,2.3,1.7],spots:[[.52,1.72,Math.PI/2],[.55,2.6,1.2],[.5,.8,1.5]],own:{arnaiz:[.98,2.78,1.3]}},{id:"lobby",name:"the lobby",b:[ye,0,-Ae,2.3,ss,Ae],light:"#ffc27a",int:2.4,lamp:[1.15,2.2,1.7],spots:[[1.25,2.2,0],[.65,2.7,.3],[1.75,2.7,-.3],[.6,1.7,.5]]},{id:"auditorium",name:"the auditorium",b:[ye+2.37,0,-Ae,4.15,Oi,Ae],light:"#b0785c",int:.95,lamp:[2.3,4.6,2.2],spots:[[1,2.95,1.3],[2,2.95,1.3],[.5,2.1,1.4],[3.1,2.95,.8]]},{id:"backstage",name:"behind the screen",b:[ye+6.59,0,-Ae,1.75,Oi,Ae],light:"#8fb0b8",int:1.9,lamp:[1,3.6,2],spots:[[.85,2.5,-.2],[1.1,1.6,-.4],[.6,3,.1]]}];function j1(i,t){let e=t.core,n={c:"#3a1a18",c2:"#52282a",pat:16,r:.5},s=(D,U,Y,X,j,at)=>e.at(D,U,Y,X,j,at),r=ye+2.37,a=ye+6.52;i.shell("booth",{floor:{c:"#6a6560",c2:"#55504b",pat:11,r:.6},wall:{c:"#5c6a62",c2:"#4b5750",pat:14,r:.7},edge:n,extL:1,rH:[[-1.7,.42,1.85,2.25,1],[-.55,.75,0,2]],ceil:"#3a3a36",frontH:[[ye+1.1,.8,1,2]]}),i.shell("lobby",{floor:{c:"#1f4a4a",c2:"#e2cfa0",pat:2,r:.25},wall:{c:"#a34a36",c2:"#c07a4a",pat:4},dado:{h:1,c:"#2a1614",c2:"#3c201c",pat:5,r:.25},edge:n,extL:1,rH:[[-.7,1,0,2.15]],ceil:"#c8a878",frontH:[[ye+1.15,1.6,0,2.3]]}),i.shell("auditorium",{floor:{c:"#4a2026",c2:"#5d2a30",pat:12,r:.95},wall:{c:"#2b3f4d",c2:"#3c5563",pat:18,r:.85},edge:n,l:!1,r:!1,ceil:"#2a2420",frontH:[]}),i.shell("backstage",{floor:{c:"#7a5a3c",c2:"#5f452d",pat:1,r:.7},wall:{c:"#8a5a48",c2:"#6d4436",pat:7},edge:n,l:!1,extR:1,ceil:"#2a2622",frontH:[[ye+7.6,.8,0,2.1]]}),e.box(r-.035,ss+0,-Ae/2,.07,.14,Ae,{...n,no:1}),e.box(r+1.05,an-.16,-Ae/2,2.1,.16,Ae,{c:"#4a2026",c2:"#5d2a30",pat:12,r:.95,grid:.2,b:.01}),e.box(r+2.1,an-.3,-Ae/2,.1,1,Ae,{c:"#c9973c",c2:"#a87a2c",pat:10,m:.35,r:.4,b:.03}),e.box(r+2.1,an+.7,-Ae/2,.18,.06,Ae,{c:"#5d2026",r:.6,no:1});for(let D=0;D<6;D++)e.ball(r+2.16,an+.2,-.3-D*.56,[.03,.13,.1],{c:"#e8c978",m:.5,r:.35,s:10});for(let D of[-2.75,-2.05,-.75])s(r+1.4,an,D,Math.PI/2,U=>q.seat(U,"#8a2a36"));s(r+1.4,an,-1.4,Math.PI/2,D=>0);for(let D=0;D<4;D++)for(let U=0;U<4;U++)s(r+.75+D*.72,0,-2.95+U*.55,Math.PI/2,Y=>q.seat(Y,"#7d2630"));let o=a+.02;e.box(o,0,-3.05,.22,Oi,.62,{c:"#a3232f",pat:13,r:.9,no:1}),e.box(o,0,-.28,.22,Oi,.5,{c:"#a3232f",pat:13,r:.9,no:1}),e.box(o,4.55,-Ae/2,.26,Oi-4.55,Ae,{c:"#8a1c28",pat:13,r:.9,no:1}),e.box(o,0,-Ae/2,.2,1.5,Ae,{c:"#c9973c",c2:"#a87a2c",pat:10,m:.35,r:.4,no:1}),e.box(o+.06,1.5,-Ae/2+.05,.03,3.1,2.35,{c:"#d8d4c6",r:.95,no:1});let l=document.createElement("canvas");l.width=320,l.height=240;let c=l.getContext("2d"),u=new $i(l);u.colorSpace=dn;let f=i.scr2=new ee(new nn(2.2,1.75),new Xn({map:u,toneMapped:!1,color:new zt(1.5,1.45,1.3)}));f.position.set(o+.03,3.1,-Ae/2+.05),f.rotation.y=-Math.PI/2,i.root.add(f);let h=-1;i.tick.push(D=>{let U=Math.floor(D*12);if(U===h)return;h=U;let Y=U*7%3-1,X=D*.25;c.fillStyle=`hsl(42,24%,${58+(U%5===0?5:0)}%)`,c.fillRect(0,0,320,240),c.save(),c.translate(Y*.6,U%2*.7);let j=c.createLinearGradient(0,0,0,170);j.addColorStop(0,"#8f8770"),j.addColorStop(1,"#efe6cd"),c.fillStyle=j,c.fillRect(0,0,320,170),c.fillStyle="#6d6552",c.beginPath(),c.moveTo(0,160),c.quadraticCurveTo(70,95,140,150),c.quadraticCurveTo(220,80,320,140),c.lineTo(320,240),c.lineTo(0,240),c.fill(),c.fillStyle="#39342a",c.fillRect(0,190,320,50);for(let[_t,$t]of[[30,120],[285,140]]){c.fillRect(_t,190-$t,5,$t);for(let J=0;J<7;J++)c.save(),c.translate(_t+2,190-$t),c.rotate(J*.9+Math.sin(X*4+J)*.06),c.beginPath(),c.ellipse(18,0,21,4,.3,0,7),c.fill(),c.restore()}let at=165+Math.sin(X)*34;if(c.fillStyle="#1f1b15",c.beginPath(),c.moveTo(at-34,222),c.quadraticCurveTo(at-12,150,at-11,128),c.lineTo(at+11,128),c.quadraticCurveTo(at+12,150,at+34,222),c.fill(),c.beginPath(),c.ellipse(at-18,116,11,13,.3,0,7),c.ellipse(at+18,116,11,13,-.3,0,7),c.fill(),c.fillRect(at-10,104,20,30),c.beginPath(),c.arc(at,90,11,0,7),c.fill(),c.beginPath(),c.ellipse(at,82,25,5,0,0,7),c.fill(),c.restore(),i.ti===2){let _t=150+Math.sin(D*.8)*16;c.fillStyle="#0d0b08f0",c.beginPath(),c.ellipse(_t,205,62,12,-.06,0,7),c.fill(),c.beginPath(),c.ellipse(_t,192,30,22,0,0,7),c.fill(),c.beginPath(),c.ellipse(_t,225,26,30,0,0,7),c.fill()}c.fillStyle="#ffffff30",U%9===0&&c.fillRect(U*53%320,0,1,240),u.needsUpdate=!0});let d=r-.02,p=an+2.07,g=-1.7,m=o,x=[],v=[1.1,.87],A=[d,p,g],_=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([D,U])=>[m,3.1+U*v[1],-Ae/2+.05+D*v[0]]);for(let D=0;D<4;D++)x.push(...A,..._[D],..._[(D+1)%4]);let C=new Ze;C.setAttribute("position",new Ue(x,3));let E=i.beam=new ee(C,new Xe({transparent:!0,depthWrite:!1,side:Yn,blending:ga,uniforms:{x0:{value:d},l:{value:m-d},k:{value:1}},vertexShader:"varying float x;varying vec3 w;void main(){x=position.x;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float x;varying vec3 w;uniform float x0,l,k;void main(){float f=(x-x0)/l;gl_FragColor=vec4(vec3(1.,.93,.74)*(.16*(1.-f)*(1.-f)+.028)*k,1.);}"}));i.root.add(E);let y=(D,U)=>{D.cyl(0,0,0,.2,.05,{c:Ut.iron,r:.5}),D.cyl(0,.05,0,.06,1.25,{c:"#3a4240",m:.5,r:.4}),D.box(0,1.3,0,.62,.42,.3,{c:"#2f3836",m:.4,r:.4,b:.04}),D.at(.3,1.53,0,0,Y=>Y.lathe(0,0,0,[[.05,0],[.05,.2],[.065,.2],[.065,.27],[.03,.27]],{c:Ut.brass,m:.9,r:.25,s:16}),1,0,-Math.PI/2),D.lathe(-.2,1.7,0,[[.06,0],[.05,.5],[.07,.55]],{c:"#2a2f2e",m:.4,s:12,no:1});for(let Y of[1.98,1.02])D.at(.16,Y,.17,0,X=>X.lathe(0,0,0,[[0,0],[.19,0],[.19,.05],[0,.05]],{c:Ut.steel,m:.8,r:.35,s:24,no:1}),1,Math.PI/2)};s(ye+1.5,an,-1.7,0,D=>y(D,1)),s(ye+1.5,an,-2.75,0,D=>y(D)),s(ye+.35,an,-2.6,Math.PI/2,D=>q.shelf(D,1.3,1.7,.32,4,he("#4a4f4a"),"reels")),s(ye+.35,an,-1.05,Math.PI/2,D=>q.bench(D,.8,he("#5d3a22"))),s(ye+.9,an+ss,-1.3,0,D=>q.bulb(D,.5)),s(ye+.6,0,-2.5,0,D=>{D.box(0,0,0,.95,1.05,.55,{c:"#3a1a18",c2:"#52282a",pat:5,r:.25,b:.03}),D.box(0,1.05,0,1.05,.05,.65,{c:"#c9973c",m:.5,r:.3})});for(let[D,U,Y]of[[ye+.55,"#e0c078","#7d2630"],[ye+1.45,"#7fa6a0","#2a1614"]])s(D,1.85,-Ae+.02,0,X=>{q.pic(X,.6,.85,U,Y,Ut.brass),X.ball(0,.06,.03,[.13,.16,.01],{c:Y,r:.8}),X.box(0,-.34,.025,.44,.09,.01,{c:Y,no:1})});s(ye+2,0,-3.05,0,D=>q.plant(D,1.35,"#c9973c")),s(ye+1.15,ss,-1.6,0,D=>q.pend(D,.35,"#ffe0a8",.27)),s(ye+1.2,0,-1.3,0,D=>q.rug(D,1.5,1.5,"#7d2630","#e0b060"));let M=ye+6.59;s(M+.5,2,-1.65,0,D=>{D.at(.1,.5,0,0,U=>U.lathe(0,0,0,[[.06,0],[.1,.2],[.24,.42],[.44,.55]],{c:"#4a4f4a",r:.5,m:.3,s:22,no:1}),1,0,Math.PI/2),D.box(.18,-.6,0,.36,.9,.7,{c:"#3a2a20",c2:"#55402e",pat:1,r:.7}),D.box(.2,-2,0,.5,1.4,.8,{c:"#6b4a2f",c2:"#55371f",pat:5,r:.8})});for(let D of[-2.9,-2.6,-2.3])e.rod([M+1.5,.9,D],[M+1.45,Oi,D],.016,{c:"#b9a478",r:.9});s(M+1.55,.9,-2.6,0,D=>D.box(0,0,0,.12,.1,.9,he("#5a3320"))),s(M+.85,0,-3.15,0,D=>{D.box(0,0,0,1.2,3.4,.05,{c:"#5f7d84",c2:"#8fa894",pat:10,r:.95}),D.ball(-.2,2.5,.03,[.3,.3,.01],{c:"#e6d9a8",r:1})}),s(M+1,Oi,-1.5,0,D=>q.bulb(D,1.3));for(let D=0;D<46;D++){let U=D*2.399%6.28,Y=Math.sqrt((D+.5)/46);e.ball(M+.75+Math.cos(U)*Y*.68,.004,-1.3+Math.sin(U)*Y*1,[.07+D%4*.03,.003,.06+D%3*.03],{c:"#cdc9bb",r:1,s:7})}i.evd("hat",r+.5,an,-2.35,D=>D.at(0,.02,0,.4,U=>{U.lathe(0,0,0,[[.25,0],[.25,.015],[.12,.03],[.115,.12],[.09,.145],[0,.15]],{c:"#3c2f52",r:.85,s:24}),U.lathe(0,.03,0,[[.122,0],[.12,.045]],{c:"#d98d9c",s:20});for(let Y=0;Y<4;Y++)U.ball(.1+Y*.02,.08+Y*.02,.06-Y*.03,.035,{c:["#e6dcc8","#d98d9c","#c8a13a","#e6dcc8"][Y],r:.9,s:8})}),{d:1.7,az:.5}),i.evd("pin",r+1.35,an+.48,-.72,D=>{D.rod([-.12,0,.05],[.12,0,-.02],.004,{c:"#dfe3e6",m:1,r:.15}),D.ball(-.125,0,.052,.016,{c:"#f0e6da",r:.2})},{d:1.2,el:.6,cy:0}),i.evd("trunk",M+1.15,0,-.6,D=>{D.box(0,0,0,.75,.36,.5,{c:"#4a3a2a",c2:"#6b5238",pat:5,r:.6}),D.at(0,.36,-.25,0,U=>U.box(0,0,0,.75,.5,.05,{c:"#4a3a2a",c2:"#6b5238",pat:5,r:.6}),1,-.25),D.box(0,.34,0,.64,.03,.4,{c:"#d98d9c",c2:"#c47a8a",pat:13,r:.9}),D.cyl(.15,.37,.02,.12,.1,{c:"#e6dcc8"});for(let U of[-.25,.25])D.box(U,0,0,.05,.365,.515,{c:Ut.brass,m:.6,r:.4,no:1})},{d:2,cy:.35}),i.evd("chalk",M+.55,.008,-1,D=>{for(let U=0;U<4;U++)D.at(U%2*.16-.08,0,.5-U*.3,.1,Y=>{Y.ball(0,0,.06,[.045,.004,.09],{c:"#f6f4ec",r:1,s:10}),Y.ball(0,0,-.08,[.035,.004,.04],{c:"#f6f4ec",r:1,s:8})}),D.at(.5+U%2*.15,0,.1-U*.24,-.2,Y=>Y.ball(0,0,0,[.05,.003,.1],{c:"#e6e3d8",r:1,s:10}))},{d:2.1,el:.75,cy:0}),i.evd("spool",ye+.36,an+.47,-1.05,D=>{D.at(0,0,0,0,U=>U.lathe(0,0,0,[[0,0],[.27,0],[.27,.015],[.25,.015],[.25,.06],[.27,.06],[.27,.075],[0,.075]],{c:Ut.steel,m:.7,r:.35,s:30})),D.lathe(0,.02,0,[[.245,0],[.245,.04]],{c:"#1a1512",r:.2,s:30}),D.box(.1,.078,.16,.07,.004,.02,{c:"#e8d9a0",no:1})},{d:1.6,el:.6}),i.evd("ring",ye+.9,an+1.55,-Ae+.03,D=>{D.rod([0,.05,0],[0,.05,.06],.006,{c:Ut.iron}),D.at(0,0,.03,0,U=>U.tube([[0,.035,0],[.03,0,0],[0,-.035,0],[-.03,0,0]],.007,{c:"#f0c050",m:1,r:.15,closed:1,seg:24}))},{d:1.2,el:.05,az:0,cy:0}),i.evd("contract",ye+.7,1.105,-2.45,D=>D.at(0,0,0,-.2,U=>q.paper(U,.24,.32)),{d:1.4,el:.7});let N=(D,U,Y,X,j,at,_t=.08)=>i.facade(D,U,_t,Y,X,j,{b:0,no:1,...at}),P=ye+8.34,S=(ye+P)/2,R={c:"#c8b48c",c2:"#a8926a",pat:10,r:.9},L={c:"#8a2a2a",r:.5},z={c:"#d2a24a",m:.6,r:.3},H=Oi+.2;for(let[D,U]of[[ye-.1,S],[S,P+.1]])N((D+U)/2,2.9,U-D,H-2.9,.14,R),N((D+U)/2,2.3,U-D+.1,.62,1,L,.55),N((D+U)/2,2.38,U-D-.1,.46,.03,{c:"#ffe3b0",e:1.3},1.06),N((D+U)/2,2.26,U-D+.12,.06,1.04,z,.55),N((D+U)/2,H,U-D,.18,.3,z);for(let D of[ye,ye+2.1,P-2.1,P])N(D,0,.5,2.4,.2,{c:"#2a1614",c2:"#3c201c",pat:11,r:.2});N(ye+1.05,0,1.6,2.3,.05,{c:"#ffc98a",e:.55}),N(P-1.05,0,1.6,2.3,.05,{c:"#ffc98a",e:.4}),N(ye+3,0,1.4,2.3,.06,{c:"#5b2018",c2:"#7a2c22",pat:5,r:.3}),N(P-3,0,1.4,2.3,.06,{c:"#5b2018",c2:"#7a2c22",pat:5,r:.3});for(let D=0;D<5;D++){let U=2.6+(2-Math.abs(D-2))*.55;for(let j of[-1,1])D!==2||j>0;let Y=S+(D-2)*.62;D===2?(N(Y-.06,3,.12,U,.36,z),N(Y+.06,3,.12,U,.36,z)):N(Y,3,.2,U,.28,z)}for(let D of[-1,1])for(let U=0;U<3;U++)N(S+D*(1.9+U*.75),3.5,.42,1.7,.05,{c:"#ffbf80",c2:"#3a1a18",pat:6,e:.6},.15);t.top.box(S,Oi+.02,-Ae/2,8.6,.14,Ae+.2,{c:"#5a5650",r:.9,no:1})}function Q1(i,t){i.beam.visible=i.scr2.visible=!0,i.key.intensity=300}var tv=i=>{i.beam.material.uniforms.k.value=.3},ev=i=>{i.beam.material.uniforms.k.value=1};var lu={};ks(lu,{build:()=>iv,rooms:()=>nv,state:()=>sv});Ln();Sr();Ls();var on=2.35,Re=3,Ft=on+.14,dt=-3.75,nv=[{id:"bridge",name:"the bridge",b:[dt+1.5,Ft*3,-Re,3.6,on,Re],light:"#a9c0b0",int:1.5,lamp:[1.8,1.9,1.6],spots:[[2.3,2.3,-.2],[1.1,2.5,.3],[2.9,1.6,-.4]]},{id:"cabina",name:"the Ledesmas' cabin",b:[dt,Ft*2,-Re,2.45,on,Re],light:"#ffc08a",int:2.1,lamp:[1.2,1.8,1.5],spots:[[1.55,2.2,-.2],[1.9,1.4,-.4],[1,2.55,.2]]},{id:"cabinb",name:"Ram\xF3n's cabin",b:[dt+2.52,Ft*2,-Re,2.45,on,Re],light:"#ffc98a",int:2.1,lamp:[1.3,1.8,1.5],spots:[[1.6,2.1,-.2],[1,2.5,.2],[1.9,1.3,-.4]],own:{ramon:[1.6,1.25,-.5]}},{id:"cabinc",name:"Sor Pilar's cabin",b:[dt+5.04,Ft*2,-Re,2.46,on,Re],light:"#f0c8a0",int:1.8,lamp:[1.2,1.8,1.5],spots:[[1.6,2.1,-.2],[1,2.5,.2],[1.9,1.3,-.4]]},{id:"saloon",name:"the saloon",b:[dt,Ft,-Re,4.2,on,Re],light:"#ffb870",int:2.3,lamp:[2.1,1.8,1.7],spots:[[2.95,2.3,-.3],[1.2,2.35,.4],[3.5,1.5,-.5],[.6,1.7,.6]],own:{beatriz:[1.35,1.55,1.2],ramon:[2.85,1.6,-1.2],pilar:[3.65,2.45,-.7]}},{id:"deck",name:"the stern deck",b:[dt+4.27,Ft,-Re,3.23,on,Re],light:"#86aebd",int:1.5,lamp:[1.5,2.1,1.9],spots:[[1.3,2.1,.3],[2.1,2.3,-.3],[2.5,1.6,-.6]]},{id:"hold",name:"the hold",b:[dt,0,-Re,4.7,on,Re],light:"#ffa058",int:1.5,lamp:[2.4,1.9,1.7],spots:[[2.6,2.3,-.1],[1.3,2.4,.3],[3.6,2.2,-.3]]},{id:"sea",name:"the water",b:[dt+4.77,0,-Re,2.73,on,Re],light:"#4f8a95",int:1.3,lamp:[1.4,2.1,1.8],float:.62,spots:[[1.35,1.5,.5,.3]]}];function iv(i,t){let e=t.core,n={c:"#33404a",c2:"#46535d",pat:14,r:.5,m:.2},s=(S,R,L,z,H,D)=>e.at(S,R,L,z,H,D),r={c:"#dcdccf",c2:"#b9a88c",pat:14,r:.55},a={c:"#8a5c34",c2:"#a87646",pat:1,r:.45},o=(S,R)=>({c:S,c2:R,pat:5,r:.5}),l=(S,R,L=.62)=>[S,L,1.05,1.05+L];i.shell("bridge",{floor:a,wall:r,edge:n,extL:0,back:!0,backH:[[dt+3.3,3,1,1.95]],ceil:"#c9c9bd",frontH:[[dt+3.3,3,1,1.95]]});let c=(S,R,L,z,H)=>i.shell(S,{floor:{c:"#5d3420",c2:"#7a4a2c",pat:1,r:.35},wall:o(L,z),edge:n,backH:[l(R)],ceil:"#c9c0a8",...H});c("cabina",dt+1.55,"#7a4a2c","#935e3a",{extL:1,rH:[[-.55,.7,0,1.95]]}),c("cabinb",dt+4.1,"#5f6d5c","#748270",{l:!1,rH:[[-.55,.7,0,1.95]]}),c("cabinc",dt+6.6,"#b9b09a","#cdc5b0",{l:!1,extR:1}),i.shell("saloon",{floor:{c:"#6a2f2a",c2:"#c99a5a",pat:12,r:.95},wall:o("#5a2c18","#7a4226"),edge:n,extL:1,backH:[l(dt+.8),l(dt+2.1),l(dt+3.4)],rH:[[-.8,.85,0,2]],ceil:"#d8ccaa"}),i.shell("deck",{floor:a,edge:n,back:!1,l:!1,r:!1,noFront:1,ceil:"#8c8c80"}),i.shell("hold",{floor:{c:"#4a4f50",c2:"#7a4a30",pat:14,r:.6,m:.3},wall:{c:"#3f4a50",c2:"#8a4a30",pat:14,r:.6,m:.25},edge:n,extL:1,ceil:"#33383a",frontH:[]});for(let[S,R]of[[dt+1.55,2],[dt+4.1,2],[dt+6.6,2],[dt+.8,1],[dt+2.1,1],[dt+3.4,1]])s(S,Ft*R+1.36,-Re+.02,0,L=>{let z=[];for(let U=0;U<16;U++)z.push([Math.cos(U*Math.PI/8)*.31,Math.sin(U*Math.PI/8)*.31,0]);L.tube(z,.038,{c:Ut.brass,m:.9,r:.25,closed:1,seg:40});let H=new Bn;H.moveTo(-.36,-.36),H.lineTo(.36,-.36),H.lineTo(.36,.36),H.lineTo(-.36,.36);let D=new bs;D.absarc(0,0,.3,0,Math.PI*2,!0),H.holes.push(D),L.at(0,0,-.06,0,U=>U.shape(H,.05,{c:R===1?"#5a2c18":S<dt+2?"#7a4a2c":S<dt+5?"#5f6d5c":"#b9b09a",r:.5,cs:24}))});s(dt+2.9,Ft*3,-2.3,0,S=>{S.cyl(0,0,0,.16,.05,{c:Ut.brass,m:.9,r:.3}),S.cyl(0,.05,0,.05,.85,{c:Ut.brass,m:.9,r:.3}),S.lathe(0,.9,0,[[.05,0],[.17,.05],[.17,.16],[.12,.22],[0,.25]],{c:Ut.brass,m:.9,r:.2,s:20})}),s(dt+3.6,Ft*3,-2.2,0,S=>{S.cyl(0,0,.1,.06,.95,he("#4a2416"));let R=[];for(let L=0;L<12;L++)R.push([Math.cos(L*Math.PI/6)*.38,1.05+Math.sin(L*Math.PI/6)*.38,0]);S.tube(R,.03,{...he("#6b3a20"),closed:1,seg:40});for(let L=0;L<8;L++){let z=L*Math.PI/4;S.rod([0,1.05,0],[Math.cos(z)*.52,1.05+Math.sin(z)*.52,0],.016,he("#6b3a20"))}S.ball(0,1.05,.02,.06,{c:Ut.brass,m:.9,r:.2})}),s(dt+2,Ft*3,-1.5,Math.PI/2,S=>{q.table(S,1.1,.7,.82,he("#5a3320")),S.at(0,.825,0,.1,R=>R.at(0,0,0,0,L=>L.quad(.8,.5,{c:"#d9d2b4",c2:"#7f9aa0",pat:10,r:.95}),1,-Math.PI/2))}),s(dt+4.7,Ft*3,-2.7,0,S=>{S.cyl(0,0,0,.09,.95,{c:Ut.brass,m:.9,r:.3}),S.at(0,1.1,.06,0,R=>R.lathe(0,0,0,[[0,0],[.19,0],[.19,.12],[0,.12]],{c:Ut.brass,m:.9,r:.25,s:24}),1,Math.PI/2),S.at(0,1.1,.185,0,R=>R.lathe(0,0,0,[[.16,0],[0,0]],{c:"#f2ead0",s:24,e:.3,no:1}),1,Math.PI/2)}),s(dt+3.3,Ft*3+on,-1.5,0,S=>q.bulb(S,.2));let u=(S,R,L,z)=>s(S,Ft*2,-1.7,0,H=>{if(q.bed(H,R,L,.8),z){H.box(0,1.25,0,.84,.08,1.9,he("#5a3320")),H.box(0,1.33,0,.78,.12,1.84,{c:R,r:.9,b:.04,no:1});for(let D of[-.95,.95])for(let U of[-.4,.4])H.rod([U,.5,D],[U,1.3,D],.025,he("#5a3320"))}});u(dt+.5,"#e6e0d0","#7a3a4a",1),u(dt+3,"#dcdfd8","#3f5a6a"),u(dt+5.55,"#f0ece0","#8aa6a0"),s(dt+5.55,Ft*2+.5,-1.9,0,S=>{S.ball(0,.03,-.45,.1,{c:"#8e5a38",r:.6}),S.ball(0,.07,-.5,[.105,.07,.1],{c:"#16110f",r:.5}),S.ball(0,-.02,.05,[.2,.1,.4],{c:"#f0ece0",r:.9})}),s(dt+2.05,Ft*2,-2.7,0,S=>{q.table(S,.6,.42,.74),S.at(0,.74,0,0,R=>q.lampT(R,"#c8963a"),.8)}),s(dt+4.55,Ft*2,-2.72,0,S=>{q.table(S,.7,.42,.74),S.at(.2,.74,-.05,0,R=>q.lampT(R),.8)}),s(dt+4.5,Ft*2,-2.1,Math.PI,S=>q.chair(S)),s(dt+7.05,Ft*2,-2.72,0,S=>{q.table(S,.6,.42,.74),S.at(0,.74,0,0,R=>q.oil(R,1)),S.cyl(.2,.74,.05,.05,.1,{c:"#e9ebe4",no:1})}),s(dt+6.75,Ft*2,-1.5,-.9,S=>q.chair(S)),s(dt+1.75,Ft*2,-1.1,0,S=>q.rug(S,1,.8,"#7a3a4a","#d8b878"));for(let S of[1.35,3.8,6.3])s(dt+S,Ft*2+on,-1.4,0,R=>q.pend(R,.22,"#ffdca8",.12));s(dt+2.1,Ft,-1.35,0,S=>{q.round(S,.5,.74),S.cyl(0,.74,0,.44,.008,{c:"#2f5a48",r:.9,s:26,no:1});for(let R=0;R<9;R++)S.at(-.2+R%5*.1,.75,-.1+(R>4?.2:0),R*.7,L=>L.box(0,0,0,.06,.003,.09,{c:R%3?"#f2eee0":"#8a2a36",b:0,no:1}))}),s(dt+1.45,Ft,-1.3,1.5,S=>q.chair(S)),s(dt+2.75,Ft,-1.35,-1.5,S=>q.chair(S)),s(dt+.5,Ft,-2.6,0,S=>q.sofa(S,"#3f5a6a",.85)),s(dt+3.55,Ft,-2.7,0,S=>q.cabinet(S,.9,1.25,.4)),s(dt+2.15,Ft,-2.75,0,S=>q.shelf(S,.9,1,.3,2,void 0,"bottles")),s(dt+2.1,Ft+on,-1.4,0,S=>q.pend(S,.3,"#ffd59a",.22));let f={c:"#dcdccf",r:.5},h=(S,R)=>{for(let L of[.45,.9])S.rod([-R/2,L,0],[R/2,L,0],.018,f);for(let L=0;L<=5;L++)S.rod([-R/2+L*R/5,0,0],[-R/2+L*R/5,.92,0],.02,f)};s(dt+5.9,Ft,-2.94,0,S=>h(S,3.1)),t.right.at(dt+7.45,Ft,-1.5,Math.PI/2,S=>h(S,2.9));for(let S of[dt+4.4,dt+7.4])e.rod([S,Ft,-2.94],[S,Ft*2-.1,-2.94],.04,f);s(dt+6.55,Ft,-1.95,0,S=>{S.box(0,0,0,.9,.12,.6,{c:"#3a4548",r:.6});for(let R of[-.36,.36])S.box(R,.12,0,.08,.55,.45,{c:"#56636a",r:.5,m:.3});S.at(-.34,.45,0,0,R=>R.lathe(0,0,0,[[.1,0],[.22,0],[.22,.04],[.14,.05],[.14,.63],[.22,.64],[.22,.68],[.1,.68]],{c:"#4a3a30",c2:"#8a7a5a",pat:18,r:.6,m:.4,s:22}),1,0,-Math.PI/2),S.cyl(.5,.38,0,.06,.14,{c:Ut.iron,m:.7})}),s(dt+4.95,Ft,-2.4,0,S=>{for(let R of[-.13,.13])S.lathe(R,0,0,[[.1,0],[.07,.05],[.07,.3],[.1,.36],[0,.38]],{c:"#2c3236",m:.5,r:.5,s:14})}),s(dt+5.6,Ft,-.55,.3,S=>{for(let R=0;R<4;R++){let L=[];for(let z=0;z<12;z++)L.push([Math.cos(z*.523)*(.24-R*.012),.02+R*.035,Math.sin(z*.523)*(.24-R*.012)]);S.tube(L,.02,{c:"#b9a478",r:.95,closed:1,seg:36})}}),s(dt+5.6,Ft+on-.1,-2,0,S=>q.bulb(S,.15));for(let S=0;S<9;S++)s(dt+.5+S%4*.56,(S>=4?.4:0)+(S===8?.4:0)+(S>7,0),-2.55+0,(S%3-1)*.06,R=>{q.crate(R,.5,.38,.42),R.box(0,.1,.222,.2,.14,.01,{c:"#d9c9a0",no:1})});for(let S of[3.3,3.95])s(dt+S,0,-2.6,0,R=>q.barrel(R));s(dt+4.3,0,-1.4,0,S=>{for(let R of[-.16,.16])S.rod([R,0,0],[R,on,-.3],.025,he("#6b4a2f"));for(let R=0;R<8;R++)S.rod([-.16,.25+R*.28,-.03*R],[.16,.25+R*.28,-.03*R],.016,he("#6b4a2f"))});for(let S of[0,1.55,3.1,4.65])e.box(dt+S+.03,0,-Re+.05,.1,on,.1,{...n,no:1});s(dt+2.4,on,-1.4,0,S=>q.oil(S,1),[1.2,-1.2,1.2]),e.box(dt+6.13,-.14,-Re/2,2.73,.14,Re,{c:"#14343a",r:.4,no:1}),t.right.box(dt+7.53,0,-Re/2,.05,.9,Re,{c:"#1b454b",r:.2,no:1}),i.pool(dt+6.13,0,-Re/2,2.7,Re-.04,1,{a:.74,c:"#0f4750"}),s(dt+5.2,0,-2.2,0,S=>{let R=new Bn;R.moveTo(0,0),R.lineTo(.9,.9),R.lineTo(.9,2.3),R.lineTo(-.4,2.3),R.lineTo(-.4,0),S.shape(R,.5,{c:"#2a3138",c2:"#8a4a30",pat:14,r:.6})}),s(dt+5.6,.25,-1.95,0,S=>{for(let R=0;R<4;R++)S.at(0,.15,0,R*Math.PI/2,L=>L.at(0,.28,0,0,z=>z.box(0,0,0,.2,.3,.03,{c:Ut.brass,m:.8,r:.35,b:.014}),1,0,.25))},[1,1,1]),i.evd("valise",dt+2,Ft*3,-1.45,S=>S.at(0,0,0,.15,R=>q.bag(R,"#8a3a3a")),{d:1.8,el:.18,cy:.18,az:.5}),i.evd("cuff",dt+4,Ft*2+0,-2.72,S=>{S.box(0,0,0,.5,.78,.36,he("#6b4429")),S.lathe(0,.74,0,[[.1,0],[.19,.1],[.2,.12],[.17,.11],[.1,.05],[0,.05]],{c:"#e9ebe4",r:.2,s:22}),S.at(.06,.84,.06,.3,R=>{R.box(0,0,0,.22,.03,.16,{c:"#efeade",pat:13,r:.95}),R.box(.1,.005,.05,.07,.034,.07,{c:"#3c3d3a",r:.9})})},{d:1.5,cy:.86,el:.55}),i.evd("telegram",dt+4.42,Ft*2+.745,-2.65,S=>S.at(0,0,0,.25,R=>q.paper(R,.22,.15,"#e6cf98")),{d:1.2,el:.7,cy:0}),i.evd("handle",dt+7.1,Ft+0,-2.84,S=>{S.box(0,.55,0,.2,.5,.04,{c:"#8a5c34",r:.7}),S.at(0,.62,.05,0,R=>{R.rod([0,-.3,0],[0,.32,0],.024,{c:Ut.iron,m:.8,r:.35}),R.rod([0,.32,0],[.2,.32,0],.024,{c:Ut.iron,m:.8,r:.35}),R.rod([.2,.32,0],[.2,.5,0],.03,{c:"#3c3d3a",r:.9})})},{d:1.7,cy:.7,el:.1}),i.evd("crate",dt+2.75,.4,-2.5,S=>{S.at(0,0,0,0,R=>R.quad(.42,.34,{c:"#c8b070",c2:"#a88a4a",pat:9,r:1}),1,-Math.PI/2);for(let R=0;R<9;R++)S.at(-.1+R*.37%.3,.01,-.1+R*.23%.25,R*1.3,L=>L.rod([0,0,0],[.16,.02,0],.005,{c:"#d8c07a"}))},{d:2,cy:0,el:.5}),i.evd("score",dt+2.32,Ft+.752,-1.15,S=>S.at(0,0,0,-.3,R=>q.paper(R,.13,.2)),{d:1.3,el:.75,cy:0}),i.evd("drift",dt+6.9,1,-.7,S=>{S.ball(0,.03,0,[.18,.02,.15],{c:"#e6ddc2",r:.9}),S.ball(0,.07,0,[.1,.06,.1],{c:"#e6ddc2",r:.9}),S.lathe(0,.04,0,[[.102,0],[.1,.025]],{c:"#2c1a12",s:18})},{d:1.8,el:.4});let d=dt+6.3;e.lathe(d,Ft*3,-1.6,[[.55,0],[.55,1.35],[.58,1.35],[.58,1.42],[.45,1.42]],{c:"#a8402f",r:.55,s:28,no:1}),e.lathe(d,Ft*3+1.42,-1.6,[[.55,0],[.55,.5],[.48,.5],[.48,.1]],{c:"#1d1f22",r:.6,s:28,no:1}),e.lathe(d,Ft*3+.6,-1.6,[[.56,0],[.56,.3]],{c:"#e8dfc8",r:.6,s:28,no:1}),e.rod([dt+.7,Ft*3,-1.5],[dt+.7,Ft*4+1.6,-1.5],.05,he("#8a5c34")),e.rod([dt+.7,Ft*4+1.5,-1.5],[dt+7.2,Ft*3,-1.5],.008,{c:"#222"}),e.ball(dt+.7,Ft*4+1,-1.38,.06,{c:"#ffe9c0",e:7}),e.box(dt+3.3,Ft*4-.1,-1.5,3.9,.12,Re+.3,{c:"#c9c9bd",r:.7,no:1});let p=new Bn;p.moveTo(0,.9),p.lineTo(-1.05,Ft+1),p.lineTo(0,Ft+.8),e.at(dt-.1,0,-Re+.9,0,S=>S.shape(p,1.2,{c:"#2a3138",c2:"#6a3a28",pat:14,r:.55}));let g=i.shore=new vn;g.position.set(0,0,-Re/2),i.root.add(g);let m=new wn,x=5,v=()=>(x=x*16807%2147483647)/2147483647;for(let S=0;S<64;S++){let R=(S/63-.5)*2.1,L=21+v()*3,z=.7+v()*v()*3.4,H=.8+v()*1.1,D=Math.sin(R)*L,U=Math.cos(R)*L;m.at(D,.9,U,R+Math.PI,Y=>{Y.box(0,0,0,H,z,.6,{c:"#1a2a30",r:1,b:0});for(let X=.2;X<z-.15;X+=.27)for(let j=-H/2+.15;j<H/2-.1;j+=.24)v()>.42&&Y.box(j,X,.31,.1,.12,.02,{c:v()>.25?"#ffc070":"#bfe0e0",e:2.6,b:0})})}for(let S=0;S<46;S++){let R=(S/45-.5)*2;m.ball(Math.sin(R)*19.4,1.15,Math.cos(R)*19.4,.07,{c:"#ffd490",e:8,s:6})}let A=new ee(m.build(),i.mat);g.add(A);let _=new wn;_.at(-6,.9,-24,0,S=>{S.ball(0,-.3,0,[4,.9,1.2],{c:"#16242a",r:1}),S.cyl(.4,.4,0,.16,1.3,{c:"#8fa09c",r:.8})}),g.add(new ee(_.build(),i.mat));let C=new ee(new Di(.16,10,8),new Xn({color:"#fff",toneMapped:!1}));C.position.set(-5.6,2.85,-24),g.add(C),i.tick.push(S=>{let R=S%5/5,L=R<.09||R>.16&&R<.25?9:.25;C.material.color.setRGB(L,L*.95,L*.8)});let E=i.pool(0,-.5,-3.15-24,90,48,1.28,{a:1,c:"#08242a",g:.28,fog:1});i.seaM=E,i.winM.visible=!1,i.S.background.setRGB(.0105,.028,.034),i.swing=S=>{g.rotation.y=S*Math.PI};let y=(S,R,L,z,H,D,U=.1)=>i.facade(S,R,U,L,z,H,{b:0,no:1,...D}),M=dt+7.5,N=(dt+M)/2;for(let[S,R]of[[dt-.1,N],[N,M+.1]]){let L=(S+R)/2,z=R-S;y(L,0,z,Ft*2-.1,.1,{c:"#2a3138",c2:"#7a4430",pat:14,r:.5}),y(L,0,z,.9,.12,{c:"#7a2f28",c2:"#5a231e",pat:14,r:.6}),y(L,Ft*2-.1,z,on+.2,.1,r),y(L,Ft*2-.16,z,.1,.2,{c:"#c9973c",m:.5,r:.35}),y(L,Ft*3-.08,z,.08,.24,{c:"#5a3320",r:.5})}y(N-.9,Ft*3,1.8,on,.1,r),y(N+.6,Ft*3,1.2,on,.1,r),y(N-.9,Ft*3+1,1.5,.9,.12,{c:"#ffe0a8",e:.5}),y(N+.55,Ft*3+1,.9,.9,.12,{c:"#ffe0a8",e:.5});for(let S=0;S<7;S++)for(let R of[1,2]){let L=dt+.6+S*1.05;(L<N?t.L:t.R).at(L,Ft*R+1.36,.17,0,z=>{z.at(0,0,0,0,H=>{H.lathe(0,0,0,[[.2,0],[.27,0],[.27,.03],[.2,.03]],{c:Ut.brass,m:.9,r:.3,s:20,no:1}),H.lathe(0,.012,0,[[.2,0],[0,0]],{c:"#ffc27a",e:(S*3+R)%4?.9:.12,s:20,no:1})},1,Math.PI/2)})}let P=Object.getPrototypeOf(i).clear;i.clear=()=>{i.winM.visible=!0,i.S.background.set("#0b1517"),delete i.clear,P.call(i)}}function sv(i,t){let e=t>=3?1:0,n=i.sv0??e;i.sv0=e,i.to("swing",2600,s=>{let r=s<.5?2*s*s:1-(2-2*s)**2/2;i.swing(n+(e-n)*r)}),i.key.intensity=300}var hu={};ks(hu,{build:()=>av,rooms:()=>rv,state:()=>ov});Ln();Ls();uc();var Nn=2.6,Se=3.3,ln=Nn+.14,Lt=-4.4,rv=[{id:"loft",name:"the sleeping room",b:[Lt,ln,-Se,3.3,Nn,Se],light:"#ffc08a",int:1.5,lamp:[1.9,1.7,1.6],spots:[[1.9,2.4,-.2],[2.5,2.6,-.3],[1.4,2.7,.2]]},{id:"kitchen",name:"the kitchen",b:[Lt+3.37,ln,-Se,2.93,Nn,Se],light:"#ffad68",int:2.1,lamp:[1.4,1.9,1.6],spots:[[1.2,2.4,.1],[2,2.6,-.2],[.6,2.6,.4]]},{id:"workshop",name:"the workshop",b:[Lt,0,-Se,3.3,Nn,Se],light:"#ffb060",int:2.3,lamp:[1.35,1.75,1.35],spots:[[1.9,2.75,-.2],[1,2.8,.4],[1.5,2.9,0]],own:{mariano:[1.3,2.05,.3],santo:[2.62,1.75,1.15]}},{id:"stairs",name:"the foot of the stairs",b:[Lt+3.37,0,-Se,1.2,Nn,Se],light:"#c9a070",int:.75,lamp:[.6,1.9,2.2],spots:[[.6,1.72,-1.2],[.6,2.6,-.6]]},{id:"store",name:"the storeroom",b:[Lt+4.64,0,-Se,1.66,Nn,Se],light:"#ffb878",int:1.6,lamp:[.8,1.9,1.6],spots:[[.95,2.4,-.2],[.7,1.7,.3]]},{id:"yard",name:"the yard",b:[Lt+6.37,0,-Se,1.55,Nn+1.2,Se],light:"#7fa8b8",int:1.35,lamp:[.8,2.9,2],spots:[[.5,2.5,.2],[1.1,2.1,-.3],[.8,2.95,0]]},{id:"landing",name:"the boat landing",b:[Lt+7.99,0,-Se,1.5,Nn+1.2,Se],light:"#8fb0b0",int:1.3,lamp:[.7,2.9,2],spots:[[.6,2.2,.1],[1,2.7,-.2]]}],cu={c:"#a88a54",c2:"#7d6238",pat:9,r:.95},Rn={c:"#5a3b22",c2:"#74502f",pat:16,r:.7};function av(i,t){let e=t.core,n=(h,d,p,g,m,x)=>e.at(h,d,p,g,m,x),s=(h,d)=>i.shell(h,{floor:{c:"#8a6a3e",c2:"#a5834f",pat:1,r:.7},wall:cu,edge:Rn,ceil:"#7d6238",...d});s("loft",{extL:1,backH:[[Lt+2.2,1,.8,1.8]],rH:[[-.6,.8,0,1.95]],frontH:[[Lt+1.7,1.4,.7,1.8]]}),s("kitchen",{l:!1,extR:1,backH:[[Lt+5,.9,.9,1.8]],frontH:[[Lt+4.9,1.3,.7,1.8]]}),s("workshop",{extL:1,floor:{c:"#7a6a52",c2:"#5f523e",pat:10,r:.95},wall:{c:"#8a6a44",c2:"#6d5233",pat:5,r:.85},rH:[[-1.55,1.15,0,2.05]],backH:[[Lt+1.2,1.1,1,1.9]],frontH:[[Lt+1.2,1.2,0,2.1]]}),s("stairs",{l:!1,floor:{c:"#7a6a52",c2:"#5f523e",pat:10,r:.95},wall:{c:"#8a6a44",c2:"#6d5233",pat:5,r:.85},rH:[[-.55,.8,0,2]]}),s("store",{l:!1,extR:0,floor:{c:"#7a6a52",c2:"#5f523e",pat:10,r:.95},wall:{c:"#7d6040",c2:"#634a30",pat:5,r:.85},rH:[[-.9,.8,0,2]]}),e.box(Lt+7.95,-.16,-Se/2,3.15,.14,Se+.1,{...Rn,b:.01,no:1}),e.box(Lt+7.15,-.012,-Se/2,1.58,.012,Se,{c:"#6f7a4c",c2:"#5a5236",pat:10,r:1,grid:.16,b:0,no:1}),e.box(Lt+8.3,-.012,-Se/2,.75,.012,Se,{c:"#7a6a4c",c2:"#5f523a",pat:10,r:1,grid:.16,b:0,no:1}),e.box(Lt+9.1,-.2,-Se/2,.9,.1,Se,{c:"#173a3c",r:.3,no:1}),i.pool(Lt+9.08,-.03,-Se/2,.82,Se,0,{a:.9,c:"#124044"}),n(Lt+1.15,0,-2.65,0,h=>{q.table(h,1.7,.7,.82,he("#7a5a36"));for(let d=0;d<7;d++)h.at(-.7+d*.12,.83,.12,.2+d*.05,p=>{p.rod([0,0,-.08],[0,0,.04],.013,he("#b9854a")),p.rod([0,0,.04],[0,0,.14],.006,{c:Ut.steel,m:.9,r:.3})});h.at(.45,.82,-.05,0,d=>{d.lathe(0,0,0,[[0,0],[.1,0],[.09,.03],[.06,.1],[.07,.2],[.045,.26]],{c:"#c8a070",r:.7,s:14}),d.ball(0,.34,0,[.07,.09,.08],{c:"#c8a070",r:.6})}),h.at(.1,.82,-.12,0,d=>q.oil(d,1),1.2)});for(let h=0;h<26;h++){let d=h*2.4,p=.25+.6*(h*7%10)/10;e.at(Lt+1.3+Math.cos(d)*p,.008,-1.75+Math.sin(d)*p*.7,d,g=>g.tube([[0,0,0],[.03,.02,0],[.05,0,.01]],.008,{c:h%3?"#d9b57a":"#c49a5e",r:.9,seg:5,s:5}))}n(Lt+.3,0,-1.2,Math.PI/2,h=>{q.shelf(h,1.2,1.5,.3,3,he("#6b4a2f"),"none")}),[[.5,0],[0,1],[.5,1],[-.35,1],[-.1,2],[.35,2]].forEach(([h,d],p)=>n(Lt+.32,d*.49+.03,-1.2-h*.8,Math.PI/2,g=>{g.lathe(0,0,0,[[0,0],[.07,0],[.065,.03],[.05,.16],[.07,.24],[.03,.29]],{c:["#8a3a3a","#3f6f86","#c9a040","#dfd6c0","#4f7a5a","#7a4a7a"][p],r:.5,s:12,no:1}),g.ball(0,.33,0,.04,{c:"#b98a62",s:10}),g.at(0,.34,-.03,0,m=>m.lathe(0,0,0,[[.05,0],[.065,.005]],{c:"#e2bd55",m:.7,r:.3,s:16,no:1}),1,1.4)})),n(Lt+2.6,0,-2.85,0,h=>{for(let d=0;d<5;d++)h.at(-.25+d*.13,0,-.1*(d%2),0,p=>p.cyl(0,0,0,.07,1.2+d%3*.35,{c:"#8a6a44",c2:"#6d5233",pat:16,r:.9}),1,-.08,.03*d)});let r=Lt+3.335;e.box(r,1.2,-1.55,.03,.86,1.14,{c:"#8a3f3a",c2:"#7a342f",pat:13,r:.95,no:1,b:0}),e.rod([r,2.05,-2.14],[r,2.05,-.96],.015,Rn);for(let h=0;h<8;h++)e.box(Lt+3.97,h*.3+.02,-2.25-h*.125,1.05,.05,.26,{c:"#7a5a36",c2:"#8f6c43",pat:16,r:.6,b:.01,no:1});for(let h of[-.5,.5])e.rod([Lt+3.97+h,0,-2.15],[Lt+3.97+h,2.6,-3.25],.04,Rn);n(Lt+5.2,0,-2.95,0,h=>q.shelf(h,1,1.8,.36,4,he("#6b4a2f"),"pots")),n(Lt+6,0,-2.7,0,h=>q.crate(h,.5,.42,.45)),n(Lt+5,0,-1.3,0,h=>q.crate(h,.46,.36,.4)),n(Lt+5.5,Nn,-1.5,0,h=>q.oil(h,1),[1.1,-1.1,1.1]),n(Lt+.75,ln,-1.9,0,h=>{h.box(0,0,0,1.1,.04,1.9,{c:"#c9a566",c2:"#9a7a44",pat:9,r:.9}),h.box(0,.04,.1,.9,.05,1.5,{c:"#dfe2da",c2:"#8a3a3a",pat:12,r:.95,no:1,grid:.3}),h.box(0,.05,-.72,.5,.09,.26,{c:"#f0ece0",r:.9,b:.04,no:1});for(let d of[-.5,.5])for(let p of[-.9,.9])h.rod([d,0,p],[d,1.6,p],.012,Rn);h.tube([[-.5,1.6,.9],[-.2,1.45,.92],[.1,1.52,.91],[.5,1.6,.9]],.025,{c:"#bcd0c0",r:.95})}),n(Lt+2.75,ln,-2.9,0,h=>{q.cabinet(h,.9,1,.42,he("#5a3320")),h.at(0,1.05,0,0,d=>{d.lathe(0,0,0,[[0,0],[.09,0],[.1,.05],[.05,.1],[.07,.3],[.03,.36]],{c:"#3f6f9a",r:.4,s:14}),d.ball(0,.41,0,.045,{c:"#e0b48a"}),d.at(-.22,0,.05,0,p=>q.candle(p,.1)),d.at(.22,0,.05,0,p=>q.candle(p,.07))})}),Fi(e,Lt+2.2,ln+.8,-Se-.03,1,1,.1),n(Lt+1.95,ln,-.7,.5,h=>{h.box(0,0,0,.14,.05,.09,{c:"#8a3a3a"}),h.ball(.16,.05,.05,.05,{c:"#c9a040"})}),n(Lt+5.55,ln,-2.85,0,h=>q.stove(h)),n(Lt+3.9,ln,-2.95,0,h=>q.shelf(h,.8,1.7,.3,4,he("#6b4a2f"),"pots")),n(Lt+4.6,ln,-1.5,0,h=>{q.table(h,1,.65,.6,he("#8a6238"));for(let d=0;d<6;d++)h.cyl(-.3+d%3*.2,.6,-.1+(d>2?.2:0),.07,.035,{c:"#efe8d6",r:.9,s:14,no:1});h.box(.36,.6,0,.22,.02,.3,{c:"#4f7a3a",r:.8,no:1})}),n(Lt+6,ln,-1.4,0,h=>q.jar(h,.6)),Fi(e,Lt+5,ln+.9,-Se-.03,.9,.9,.1);for(let[h,d,p]of[[Lt+2,ln+Nn,.5],[Lt+4.7,ln+Nn,.45]])n(h,d-p,-1.5,0,g=>{g.rod([0,0,0],[0,p,0],.006,{c:"#333"}),g.at(0,-.3,0,0,m=>q.oil(m,1))});let a=(h,d,p,g)=>n(h,0,d,0,m=>{m.cyl(0,0,0,.07,p,{c:"#7a8a4a",c2:"#5a6a3a",pat:16,r:.8,r2:.05});let x=new nn(.3,1,2,7),v=x.attributes.position;for(let _=0;_<v.count;_++){let C=v.getY(_)+.5;v.setX(_,v.getX(_)*Math.sin(Math.PI*Math.min(1,C*.93+.06))),v.setZ(_,C*.9),v.setY(_,C*(1.15-1.3*C)+Math.abs(v.getX(_))*-.2)}x.computeVertexNormals();let A=x.clone();A.index.array.reverse();for(let _=0;_<g;_++)m.at(0,p-.05,0,_*6.283/g+.4,C=>{C.geo(x,{c:_%2?"#4f8a4a":"#6a9a50",r:.6}),C.geo(A,{c:"#3a6a3a",r:.7})},[1,1,1])});a(Lt+6.75,-2.8,2,8),a(Lt+7.6,-3,1.6,7),n(Lt+7.5,0,-1.9,0,h=>{for(let d of[-.25,.25])h.rod([d,0,-.2],[d,.45,0],.025,Rn),h.rod([d,0,.2],[d,.45,0],.025,Rn);h.rod([-.35,.45,0],[.35,.45,0],.03,Rn)});for(let h=0;h<6;h++)e.rod([Lt+7.94,0,-.35-h*.55],[Lt+7.94,.75,-.35-h*.55],.025,Rn);for(let h of[.3,.62])e.rod([Lt+7.94,h,-3.2],[Lt+7.94,h,-1.4],.02,Rn);n(Lt+9.05,.02,-1.6,.08,h=>{let d=new Bn;d.moveTo(-.16,.3),d.quadraticCurveTo(-.13,0,0,0),d.quadraticCurveTo(.13,0,.16,.3),d.lineTo(.13,.3),d.quadraticCurveTo(.1,.05,0,.05),d.quadraticCurveTo(-.1,.05,-.13,.3),h.at(0,0,-.95,0,p=>p.shape(d,1.9,{c:"#3f6f86",c2:"#2c5266",r:.6}));for(let p of[-.5,.1,.6])h.box(0,.24,p,.28,.025,.12,Rn);for(let p of[-.42,.42])h.rod([p,.1,-.8],[p,.1,.8],.025,{c:"#c8b070",r:.7});for(let p of[-.45,.5])h.rod([-.42,.12,p],[.42,.12,p],.016,{c:"#c8b070",r:.7})}),e.rod([Lt+8.66,-.1,-2.5],[Lt+8.66,.8,-2.5],.045,Rn),n(Lt+8.66,.8,-2.5,0,h=>q.oil(h,1)),a(Lt+8.3,-3,1.9,7),i.evd("rain",Lt+2.72,.05,-1.28,h=>{for(let d=0;d<9;d++)h.ball(d*.37%.3-.15,0,d*.53%.3-.1,[.02+d%3*.008,.004,.02+d%3*.008],{c:"#2f6a4c",r:.2,s:8})},{d:1.8,cy:.05,el:.5}),i.evd("weave",Lt+3.22,.9,-1.05,h=>h.at(0,0,0,-Math.PI/2,d=>{d.box(0,0,0,.12,.2,.006,{c:"#2f6a4c",c2:"#5a9a70",pat:9,r:.3})}),{d:1.4,el:.08,az:-.45,cy:.1}),i.evd("gouge",Lt+1.55,0,-2.35,h=>h.at(0,.018,0,1,d=>{d.rod([0,0,-.14],[0,0,.06],.022,he("#8a5a30")),d.rod([0,0,.06],[0,0,.24],.012,{c:Ut.steel,m:.9,r:.25}),d.box(0,-.014,.24,.04,.01,.06,{c:"#6b0f14",r:.3,no:1})}),{d:1.5,el:.45,cy:0}),i.evd("virgin",Lt+5.05,.37,-1.28,h=>{h.box(0,0,0,.3,.03,.26,{c:"#c8b070",c2:"#a88a4a",pat:9,r:1}),h.ball(0,.12,0,[.07,.09,.075],{c:"#efe2c4",r:.25}),h.ball(0,.12,-.02,[.076,.1,.075],{c:"#4a3424",r:.5}),h.ball(0,.11,.075,[.008,.015,.01],{c:"#efe2c4",r:.25,s:8});for(let d of[-.026,.026])h.ball(d,.13,.07,[.01,.005,.004],{c:"#2a1a12",s:8});h.ball(0,.083,.07,[.013,.005,.004],{c:"#a8443a",s:8}),h.cyl(0,.01,0,.035,.05,{c:"#efe2c4",r:.25})},{d:1.2,el:.2,cy:.1}),i.evd("receipt",Lt+5.95,.425,-2.6,h=>h.at(0,0,0,.2,d=>q.paper(d,.18,.25)),{d:1.3,el:.7,cy:0}),i.evd("ferry",Lt+8.3,0,-1.3,h=>{h.box(0,0,0,.34,.3,.3,he("#6b4a2f")),h.at(0,.3,0,.15,d=>q.book(d,"#37466b",1),.75)},{d:1.5,el:.55,cy:.3});let o=(h,d,p,g,m,x,v=.1)=>i.facade(h,d,v,p,g,m,{b:0,no:1,...x}),l=Lt+6.3,c=i.bb?(i.bb.min.x+i.bb.max.x)/2:0;for(let[h,d]of[[Lt-.1,c],[c,l+.1]]){let p=(h+d)/2,g=d-h;o(p,0,g,Nn,.1,{c:"#8a6a44",c2:"#6d5233",pat:5,r:.85}),o(p,ln-.05,g,.78,.1,cu),o(p,ln+1.8,g,.85,.1,cu),o(p,ln+.73,g,1.08,.04,{c:"#ffbf80",c2:"#5a3b22",pat:6,e:.45}),o(p,ln+.7,g,.06,.18,Rn),o(p,ln+1.78,g,.06,.18,Rn),o(p,Nn,g,.14,.2,Rn)}o(Lt+1.2,0,1.2,2.1,.13,{c:"#5a3b22",c2:"#74502f",pat:5,r:.6});let u=t.top,f=new Bn;f.moveTo(-Se/2-.8,-.25),f.lineTo(0,2.1),f.lineTo(Se/2+.8,-.25),f.lineTo(Se/2+.55,-.25),f.lineTo(0,1.8),f.lineTo(-Se/2-.55,-.25),u.at(Lt-.5,ln+Nn+.1,-Se/2,Math.PI/2,h=>h.shape(f,7.3,{c:"#8a7548",c2:"#6a5732",pat:8,r:1})),i.drops=Er(i,700,{z0:-3.2,zd:7,a:.26}),i.drops.visible=!1}function ov(i,t){i.drops.visible=t===1,i.key.intensity=250}var ki=[{...Zf,build:Ua},{...Kf,build:au},{...jf,build:ou},{...Qf,build:lu},{...tp,build:hu}];var np={tomas:{name:"Lieutenant Villareal"},severo2:{name:"Ninong Severo"},isidro2:{name:"Isidro Luna"}},rs=(i,t)=>({fig:"severo2",who:"severo2",text:i,mood:t}),li=(i,t)=>({fig:"tomas",who:"tomas",text:i,mood:t}),In=(i,t)=>({fig:t,who:"you",text:i}),as=(i,t)=>({fig:"isidro2",who:"isidro2",text:i,mood:t}),Fa={open:[rs("Up all night again, hija. Your father was the same. I would find him in the morning asleep on his own bench, with shavings in his hair."),rs("Drink your coffee. There is a policeman on your stairs. He is holding a floor plan and he looks embarrassed.","sly"),In("I carve saints, Ninong. What would the police want with a saint?","severo2"),li("Miss Alcaraz. Tomas Villareal, Manila police. You made the bishop a model of his altar, so that he could see where the light would fall."),li("I have a room I cannot understand. I have stood in it for two days. I would like to see all of it at once, from above, the way God does. Or an architect.","sly"),In("I am a woodcarver, Lieutenant. I know how people stand. That is all I know.","tomas"),li("Four people have told me where they were standing. I would like to know which of them is made of wood.")],after1:[li("The newspaper has asked who built the model. I said it was a consultant. They asked me to spell it.","sly"),{env:"JUL 1937",text:"It comes on the first of every month. You have never opened one.",btn:"Put it in the drawer"},rs("He still writes to you? After fifteen years?","sad"),rs("You were a child, and you told the truth. You do not owe that man the price of a stamp."),In("I know, Ninong.","severo2")],after2:[li("May I ask you something? There is a drawer in your bench that does not close. It is full of envelopes, and they are all from Bilibid."),In("They are from the man who killed my father.","tomas"),li("What does he say?"),In("I have no idea.","tomas"),{env:"SEP 1937",text:"This one is thicker than the others.",btn:"Put it in the drawer"}],after3:[rs("That poor usherette. She saw a hat, and her mind put a face under it. It is the most natural thing in the world."),rs("People see what they already know, hija. It is nobody's fault.","sad"),In("She nearly hanged somebody.","severo2"),rs("Give me those letters. I will burn them for you. You need the drawer."),In("They are heavy. I use them to press the glue joints.","severo2"),rs("As you like. Drink your coffee.","calm")],after4:[li("There is a prisoner at Bilibid who reads about you in the newspaper. He asked the warden for me by name. Isidro Luna.","sad"),li('He did not ask me for a lawyer. He gave me one question to carry. He said, "Ask her how tall she was."'),In("How tall I was?","tomas"),{env:"NOV 1937",text:"You take the knife you use for basswood, and you open it.",btn:"Read it"},{letter:`Remedios,

They say in the paper that you go and stand where the people stood. I thought that was a good way to do it.

I have written this in every letter, so you will have read it many times or not at all. I am not angry with you. I was never angry with you. You were eight. You came up to my belt.

I only want to ask you what you could see from there.

The boatman has died, and his daughter has sent me his book. I think you should have it. I put it in with this.

I hope you still have the saint. He was good work. Your father did the face, but I did the hands.

Isidro Luna`,btn:"Put it down"},In("Lieutenant. Do you still have the court record?","tomas"),li("I brought it with me. I will need to find you the measurements of the house."),In("No. You will not.","tomas")],ending:[li("He is at the side gate. They gave him back the clothes he came in with. They do not fit him any more.","sad"),li("I will wait here. Take as long as you want."),as("You got tall."),In("I saw the saint. I saw the shirt, and the hand, and I said your name.","isidro2"),as("I know. I worked it out in the second year. I had carried him in myself.","calm"),In("You could have told them.","isidro2"),as("I told everybody. I told the warden's dog.","sly"),as("I did not write so that you would get me out. I want you to know that. I wrote because I did not want you to be a grown woman and still be afraid of me at the bottom of the stairs.","sad"),In("A hundred and eighty letters. I never opened one.","isidro2"),as("Then you have a lot to read.","calm"),In("I kept him. The saint. He needs work. The rain got into one of his hands.","isidro2"),as("Which hand?"),In("The one on his heart.","isidro2"),as("That was the good one. I spent a week on that one.","calm"),as("Well. I have some time. Have you got a gouge I could use?","calm")],credits:"Story, models, figures, music and code made for JP Betis. Instruments from the tonejs-instruments sample library (CC BY 3.0). Sound effects from public domain collections. The people and the crimes are invented. Capiz, tides and mirrors work as described."};Fa.ending.dry=!0;Fa.ending.music="ending";var uu={title:77.76,song:0,home:87.12,ending:88.92,desk:38.4,case:50.56,talk:28.16,storm:42.24,sea:39.68,reveal:47.36},lv=["place","lift","tap","tick","paper","pen","wrong","blow","open","wind","splash","thunder","enter","find","solved","break","hello"],pe,fc,pc,mc,Cr={},Rr=null,Oa=null,dc={},gc={},du={m:.7,s:.9},ip=0,xc=i=>Cr[i]||(Cr[i]=fetch(`audio/${i}.mp3`).then(t=>{if(!t.ok)throw Error(i);return t.arrayBuffer()}).then(t=>new Promise((e,n)=>pe.decodeAudioData(t,e,n))).catch(t=>{throw delete Cr[i],t}));function cv(){if(pe){pe.state!=="running"&&!document.hidden&&pe.resume().catch(()=>{});return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}pe=new i({latencyHint:"interactive"});let t=pe.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=3,t.connect(pe.destination),fc=pe.createGain(),pc=pe.createGain(),mc=pe.createGain();for(let n of[fc,pc,mc])n.connect(t);sp(du.m,du.s),pe.resume().catch(()=>{}),lv.forEach(n=>xc(n).catch(()=>{}));let e=Rr;Rr=null,e&&rp(e);for(let n in gc)ap(n,gc[n])}function sp(i,t){if(du={m:i,s:t},!pe)return;let e=pe.currentTime;fc.gain.setTargetAtTime(i*.9,e,.08),pc.gain.setTargetAtTime(t,e,.05),mc.gain.setTargetAtTime(t*.8,e,.1)}async function rp(i){if(Rr===i||(Rr=i,!pe))return;let t=Oa;Oa=null,t&&(clearTimeout(t.tm),t.g.gain.cancelScheduledValues(pe.currentTime),t.g.gain.setTargetAtTime(0,pe.currentTime,.55),setTimeout(()=>t.src.forEach(o=>{try{o.stop()}catch{}}),3500));let e;try{e=await xc(i)}catch{return}if(Rr!==i)return;for(let o in Cr)uu[o]!==void 0&&o!==i&&o!=="talk"&&o!=="case"&&delete Cr[o];let n=pe.createGain();n.connect(fc),n.gain.setValueAtTime(0,pe.currentTime),n.gain.linearRampToValueAtTime(1,pe.currentTime+(t?1.4:.3));let s=Oa={g:n,src:[],tm:0},r=pe.currentTime+.1,a=()=>{if(Oa!==s)return;let o=pe.createBufferSource();o.buffer=e,o.connect(n),o.start(r),s.src=[...s.src.slice(-1),o],uu[i]&&(r+=uu[i],s.tm=setTimeout(a,Math.max(0,(r-pe.currentTime-2)*1e3)))};a()}async function ap(i,t){if(gc[i]=t,!pe)return;let e=dc[i];if(!e){if(!t)return;e=dc[i]={g:pe.createGain()},e.g.gain.value=0,e.g.connect(mc);try{let n=await xc(i),s=pe.createBufferSource();s.buffer=n,s.loop=!0,s.loopStart=.03,s.loopEnd=n.duration-.05,s.connect(e.g),s.start()}catch{delete dc[i];return}}e.g.gain.setTargetAtTime(gc[i],pe.currentTime,.8)}async function fu(i,t=1,e=1){if(pe)try{let n=await xc(i),s=pe.createBufferSource(),r=pe.createGain();s.buffer=n,s.playbackRate.value=e*(i==="place"||i==="tap"||i==="lift"?.94+Math.random()*.12:1),r.gain.value=t,s.connect(r),r.connect(pc),s.start()}catch{}}function hv(i){if(!pe||pe.currentTime-ip<.055)return;ip=pe.currentTime;let t=0;for(let e of i||"x")t=(t*31+e.charCodeAt(0))%97;fu("tap",.16,.75+t/97*.9)}var Ct={start:cv,vol:sp,music:rp,amb:ap,play:fu,voice:hv,hello:()=>fu("hello",.7),hide:i=>{pe&&(i?pe.suspend().catch(()=>{}):pe.resume().catch(()=>{}))},get state(){return pe?.state},info:()=>({want:Rr,cur:!!Oa,buf:Object.keys(Cr),beds:Object.keys(dc)})};var bt=(i,t=document)=>t.querySelector(i),Va=bt("#ui"),Wa=i=>new Promise(t=>setTimeout(t,b.fast?0:i)),pn=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\*(.+?)\*/g,"<em>$1</em>"),Fe=(i,t=Va)=>{let e=document.createElement("div");e.innerHTML=i.trim();let n=e.firstElementChild;return t?.append(n),n},ka={menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M4 20V9l8-5 8 5v11zM4 14h16M12 9v11"/></svg>',hint:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M8 14c-2-1.500-3-3.200-3-5.500a7 7 0 0 1 14 0c0 2.300-1 4-3 5.500z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M14 5l-7 7 7 7"/></svg>'},xu="small-hours.v1",b=window.G={st:null,sel:null,t:0,room:null,mode:"title",fast:!1,sv:Object.assign({n:1,cases:{},seen:{},opt:{music:.7,sound:.9,text:1,marks:!0}},(()=>{try{return JSON.parse(localStorage.getItem(xu))||{}}catch{return{}}})()),save(){try{localStorage.setItem(xu,JSON.stringify(b.sv))}catch{}}},Bi={};async function Ba(i){return Bi[i]||(Bi[i]=b.st.portrait(i,await Na(i))),Bi[i]}async function uv(){let i=bt("#load b"),t=b.st=new hc(bt("#c")),e=()=>{t.resize(innerWidth,innerHeight),b.mode==="model"&&!t.fp&&!t.tk&&(Ya(),b.room?t.lookRoom(b.room,{ms:200}):t.goHome(200)),b.mode==="title"&&cp(0)};e(),addEventListener("resize",()=>{clearTimeout(b.rz),b.rz=setTimeout(e,120)}),yu(),wv(),i.style.width="30%",bt("#c").addEventListener("webglcontextlost",s=>{s.preventDefault(),Lr(),Fe('<div class="page"><div><div class="mid"><h2>The lamp went out</h2><p style="margin:10px 0 24px;color:var(--dim)">Your device took the graphics away from the game. Your progress is saved.</p><button class="btn brass" style="width:100%" onclick="location.reload()">Light it again</button></div></div></div>')}),t.onLand=()=>Ct.play("place",.5),await Promise.all([document.fonts.load("18px Goudy"),document.fonts.load("16px Typed")]).catch(()=>{}),i.style.width="55%",await yc(),i.style.width="100%",lp(),await Wa(250);let n=bt("#load");n.style.opacity=0,setTimeout(()=>n.remove(),600),window.READY=1}var zi=0,pu=0,mu=0,op=0;function lp(i=0){b.hold||requestAnimationFrame(lp);let t=Math.min(.05,(i-zi)/1e3||.016);if(document.hidden)return;let e=b.st,n=i-(b.act||0)>2500&&!e.an.length&&b.mode!=="cin"&&b.mode!=="title";if(n&&(op=!op))return;let s=i-zi;zi=i,!n&&s<200&&s>0&&!b.hold&&(pu+=s,++mu===50&&(pu/mu>27&&e.G.scale>.6&&(e.G.scale=Math.max(.6,e.G.scale*.84),e.resize(innerWidth,innerHeight)),pu=mu=0)),e.frame(i,t),up(),b.pop&&_u()}b.step=(i=1,t=.4)=>{b.hold=!0;for(let e=0;e<i;e++)zi+=t*1e3,b.st.frame(zi,t);up(),b.pop&&_u()};function yu(){let i=b.sv.opt;document.documentElement.style.setProperty("--fs",i.text),Ct.vol(i.music,i.sound),b.save()}var un=async i=>{let t=bt("#fx")||Fe('<div id="fx"></div>');Va.append(t),t.getBoundingClientRect(),t.classList.toggle("on",i),await Wa(320)},Lr=()=>{for(let i of[...Va.children])i.id!=="fx"&&i.remove();b.pop=null};function cp(i){let t=b.st,e=t.G.cam.aspect<1;t.ins={b:0,t:0};let n=e?9.4:17,s=Math.tan(Math.PI/12);t.fly({tx:e?.1:-2.6,ty:e?4:4.9,tz:0,el:e?.03:.02,az:-.3,d:Math.max(n/2/s/t.G.cam.aspect,12.5/2/s)+2},i),t.focus=e?.5:.55}async function yc(){b.mode="title",b.C=null;let{sign:i,TITLE:t}=await Promise.resolve().then(()=>(uc(),ep));b.st.sign=i,await b.st.set(t,[]),b.st.sign=null,b.st.doors(0),t.night(b.st),cp(0),Object.assign(b.st.o,b.st.w),Ct.music("title"),Ct.amb("rain",.5),Lr();let e=Object.keys(b.sv.cases).length,n=b.sv.n>ki.length,s=Fe(`<div id="title"><h1>Small Hours</h1><p>${e?"Manila, 1937. The model is where you left it.":"Manila, 1937. You build small models of terrible rooms."}</p><div class="m"><button class="btn brass" data-a="go">${n?"Open the cabinet":e?"Continue":"Begin"}</button><div class="s"><button class="btn line" data-a="cases">Cases</button><button class="btn line" data-a="set">Settings</button></div></div></div>`);s.onclick=async r=>{let a=r.target.closest("button")?.dataset.a;if(a){if(Ct.start(),Ct.play("tap"),a==="set")return Mp();if(a==="cases"||n)return hp();await un(!0),b.sv.seen.open||(await vc("open"),b.sv.seen.open=1,b.save()),Xa(Math.min(b.sv.n,ki.length))}}}function hp(){let i=Fe('<div class="page"><div><h2>The cabinet</h2><p style="color:var(--dim);margin:6px 0 18px">Every model you have built, and the next one.</p><div class="l"></div><button class="btn line" style="margin-top:20px" data-a="x">Back</button></div></div>'),t=bt(".l",i);if(ki.forEach((e,n)=>{let s=b.sv.cases[e.id],r=e.id>b.sv.n,a=s?.done?new Ar(e,s).grade()[0]:s?"On the bench":r?"Not yet":"Waiting for you",o=Fe(`<button class="tag" ${r?"disabled":""}><em>${n+1}</em><div><b>${r?"A sealed box":e.title}</b><span>${r?"Finish the case before it":e.place+". "+a}</span></div></button>`,t);o.onclick=async()=>{if(Ct.play("tap"),s?.done){if(!await bu("Build this model again?","Your finished version will be replaced.","Build it again"))return;delete b.sv.cases[e.id],b.save()}await un(!0),i.remove(),Xa(e.id)}}),b.sv.n>ki.length){let e=Fe('<button class="tag"><em>&nbsp;</em><div><b>The gate</b><span>Read the ending again</span></div></button>',t);e.onclick=async()=>{await un(!0),i.remove(),await Su()}}bt("[data-a=x]",i).onclick=()=>{Ct.play("tap"),i.remove()}}var bu=(i,t,e,n="Cancel")=>new Promise(s=>{let r=Fe(`<div class="page"><div><div class="mid"><h2>${i}</h2><p style="margin:10px 0 24px;color:var(--dim)">${t}</p><div style="display:grid;gap:10px"><button class="btn brass" data-y="1">${e}</button><button class="btn line">${n}</button></div></div></div></div>`);r.onclick=a=>{let o=a.target.closest("button");o&&(Ct.play("tap"),r.remove(),s(!!o.dataset.y))}});function Hi(i,t={}){return new Promise(async e=>{for(let u of i)u.who&&u.who!=="you"&&await Ba(u.who);i.some(u=>u.who==="you")&&await Ba("remedios");let n=Fe('<div id="say" role="button" tabindex="0" aria-live="polite"><div></div><i class="go"></i></div>'),s=bt("div",n),r=-1,a=0,o=!0,l,c=()=>{if(!o){o=!0,clearInterval(a),l.innerHTML=pn(i[r].text),n.classList.add("rdy");return}if(++r>=i.length)return clearInterval(a),n.remove(),t.end?.(),e();let u=i[r],f=u.who,h=f==="you"?"You":f&&(b.C?.d.people[f]?.name||np[f]?.name||""),d=f&&b.st.tk?.p!==f?Bi[f==="you"?"remedios":f]:null;if(u.act?.(),u.fig&&b.st.tk?.p!==u.fig&&b.st.talk(u.fig,b.geo[u.fig]),b.st.tk&&f===b.st.tk.p&&b.st.nod(u.mood),s.innerHTML=`${d?`<img alt="" src="${d}">`:""}<div class="${d?"":"plain"}">${h?`<h4>${h}</h4>`:""}<p></p></div>`,l=bt("p",s),n.classList.remove("rdy"),b.fast){o=!0,l.innerHTML=pn(u.text),n.classList.add("rdy");return}o=!1;let p=pn(u.text),g=0,m=p.replace(/<[^>]+>/g,"");l.innerHTML=`<span></span><i class="u">${m}</i>`;let x=l.firstChild,v=l.lastChild;clearInterval(a);let A=performance.now();a=setInterval(()=>{let _=Math.floor((performance.now()-A)/21);_>g&&(g=Math.min(m.length,_),x.textContent=m.slice(0,g),v.textContent=m.slice(g),g%3===0&&/\w/.test(m[g-1]||"")&&Ct.voice(f)),g>=m.length&&(clearInterval(a),o=!0,l.innerHTML=p,n.classList.add("rdy"))},21)};n.onclick=()=>{Ct.start(),c()},n.onkeydown=u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),u.stopPropagation(),c())},n.focus({preventScroll:!0}),c()})}b.geo={};async function vc(i){let t=Fa[i];if(!t)return;let e=b.mode;b.mode="scene",Lr(),await un(!0);for(let r of t)for(let a of[r.fig,r.who])a&&a!=="you"&&(b.geo[a]=await Na(a));Ct.music(t.music||"desk"),Ct.amb("rain",t.dry?0:.35);let n=[],s=async()=>{if(n.length){let r=n;n=[],r[0].fig&&b.st.tk?.p!==r[0].fig&&(await un(!0),b.st.talk(r[0].fig,b.geo[r[0].fig]),b.st.ins={b:200,t:0}),await un(!1),await Hi(r)}};for(let r of t)r.letter||r.env?(await s(),await dv(r)):(n.length&&r.fig&&r.fig!==n[0].fig&&await s(),n.push(r));await s(),await un(!0),b.st.untalk(),b.mode=e}var dv=i=>new Promise(async t=>{Ct.play("paper");let e=Fe(i.env?`<div class="page"><div><div class="mid"><div class="env"><i class="pm"></i><div class="st">BILIBID<br>PRISON<br>${i.env}</div><div class="ad">Srta. Remedios Alcaraz<br>Calle Hidalgo, Quiapo<br>Manila</div></div><p style="text-align:center;margin-bottom:22px;color:var(--capiz)">${pn(i.text)}</p><button class="btn brass" style="width:100%">${i.btn||"Put it in the drawer"}</button></div></div></div>`:`<div class="page"><div><div class="letter"><p class="typed">${pn(i.letter)}</p></div><button class="btn brass" style="margin-top:20px">${i.btn||"Fold it away"}</button></div></div>`);Va.append(bt("#fx")||""),await un(!1),bt("button.btn",e).onclick=async()=>{Ct.play("paper"),await un(!0),e.remove(),t()}});async function Xa(i){let t=ki[i-1];b.mode="load",Lr(),await un(!0);for(let r of Object.keys(Bi))["remedios","tomas"].includes(r)||delete Bi[r];let e=!b.sv.cases[t.id],n=b.C=new Ar(t,b.sv.cases[t.id]);b.sv.cases[t.id]=n.s;let s=Object.keys(t.people);await b.st.set({...t.build,mins:t.mins},s),b.st.focus=void 0;for(let r of s)await Ba(r);await Ba("remedios"),await Ba("tomas"),b.sel=b.room=null,b.t=0,Ct.music(t.music||"case");for(let r of["rain","sea","crickets","film"])Ct.amb(r,t.amb?.[r]??(r==="rain"&&!t.amb?.18:0));if(b.st.ins={b:0,t:0},e){b.mode="brief",b.st.doors(0),b.st.state(0,!0);let r=b.st.home;b.st.fly({...r,az:.42,el:.14,d:b.st.fit()*1.12},0),Object.assign(b.st.o,b.st.w),b.st.ins={b:190,t:0},b.st.fly({az:-.1},16e3);let a=Fe(`<div id="top"><div><h2 style="font-size:1.7em">${t.title}</h2><p>${t.place}<br>${t.date}</p></div></div>`);await un(!1),await Hi(t.brief),a.remove(),Ct.play("open"),b.st.to("doors",1900,o=>b.st.doors(o)),b.st.ins={b:0,t:0},b.mode="model",vu(),b.st.goHome(2e3),b.save(),await Wa(1900)}else b.mode="model",b.st.doors(1),vu(),b.st.goHome(0),Object.assign(b.st.o,b.st.w),await un(!1);Pr(),n.s.night&&!n.s.done&&qa()}var Us=i=>i==="you"?"You":b.C.d.people[i].name,gu=i=>b.st.def.rooms.find(t=>t.id===i).name,bc=i=>i>=b.C.d.deadFrom?[b.C.d.victim]:[];function vu(){let i=b.C,t=i.d;Lr(),bt("#fx")?.classList.remove("on"),Fe(`<div id="top"><div><h2>${t.title}</h2><p id="sub"></p></div><nav><button class="ic hid" id="home" aria-label="See the whole model">${ka.home}</button><button class="ic" id="hint" aria-label="Ask for a hint">${ka.hint}</button><button class="ic" id="menu" aria-label="Menu">${ka.menu}</button></nav></div>`);let n=Fe(`<div id="dock"><div id="chips"></div><div id="rail" style="--n:${i.T}" role="tablist" aria-label="Time of night"></div><div id="acts"><button class="btn line" id="aq">Question</button><button class="btn line" id="af">Findings</button><button class="btn brass" id="ar">Run the night</button></div></div>`);Object.keys(t.people).forEach(r=>{let a=Fe(`<button class="chip" data-p="${r}"><img alt="" src="${Bi[r]}"><b>${Us(r)}</b><span></span></button>`,bt("#chips"));a.onclick=()=>{Ct.play("tap"),za(b.sel===r?null:r)}}),t.times.forEach((r,a)=>{let o=Fe(`<button role="tab" data-t="${a}">${r}</button>`,bt("#rail"));o.onclick=()=>Ir(a)});let s=bt("#rail");s.onpointermove=r=>{if(r.buttons&&r.pointerType!=="mouse"||r.buttons===1){let a=s.getBoundingClientRect();Ir(Math.max(0,Math.min(i.T-1,Math.floor((r.clientX-a.left)/a.width*i.T))))}},bt("#home").onclick=()=>{Ct.play("tap"),b.room=null,b.st.leave(),b.st.goHome(),He()},bt("#menu").onclick=bv,bt("#hint").onclick=wp,bt("#aq").onclick=()=>{Ct.play("tap"),mv()},bt("#af").onclick=()=>{Ct.play("tap"),xp()},bt("#ar").onclick=()=>i.s.night?qa():vp(),Ya(),Si(0),He()}function Ya(){let i=bt("#dock");if(i&&b.mode==="model"){let t=innerWidth>innerHeight*1.4&&innerHeight<560;b.st.ins={b:i.offsetHeight-22,t:t?30:62}}}function Si(i){let t=b.C.at(b.t);b.st.place(t,{down:bc(b.t).filter(e=>t[e]),ms:i===0?1:void 0,land:i!==0})}function He(){let i=b.C;if(!bt("#dock"))return;let t=i.at(b.t);for(let n of document.querySelectorAll(".chip")){let s=n.dataset.p,r=t[s];n.classList.toggle("on",b.sel===s),n.classList.toggle("no",!r),n.setAttribute("aria-pressed",b.sel===s),bt("span",n).textContent=r?gu(r).replace(/^the /,""):"where?",bt("img",n).classList.toggle("dead",bc(b.t).includes(s))}for(let n of document.querySelectorAll("#rail button")){let s=+n.dataset.t;n.classList.toggle("on",s===b.t),n.setAttribute("aria-selected",s===b.t),n.classList.toggle("full",Object.values(i.at(s)).every(Boolean))}bt("#af").innerHTML=`Findings <small>${i.s.found.length}/${i.evTotal()}</small>`;let e=fv().length;bt("#aq").innerHTML=`Question${e?` <small>${e}</small>`:""}`,bt("#aq").setAttribute("aria-label",e?`Question, ${e} new statements`:"Question"),bt("#ar").textContent=i.s.night?"Name the killer":"Run the night",bt("#sub").textContent=b.st.fp?"":b.room?gu(b.room)[0].toUpperCase()+gu(b.room).slice(1)+", "+i.d.times[b.t]:i.d.place,bt("#home").classList.toggle("hid",!b.room||!!b.st.fp);for(let n of Object.values(b.st.figs))n.userData.m.userData.u.uSel.value=n.userData.id===b.sel?1:0;b.st.fp||b.st.tray(!b.room),Ha(),b.save()}var fv=()=>b.C.lines().filter(i=>!b.C.s.heard.includes(i.id));function Ir(i){if(i===b.t||b.mode!=="model")return;b.act=zi;let t=b.st.fp&&b.C.s.rec[b.st.fp.p][b.t];b.t=i,Ct.play("tick"),Jn(),Si(),b.st.state(i),b.st.fp&&(b.C.s.rec[b.st.fp.p][i]!==t?Fs():(b.st.figs[b.st.fp.p].visible=!1,fp(),pp())),He()}function za(i){if(!(b.mode!=="model"||b.st.fp)){if(Jn(),b.sel=i,i){let t=b.C.at(b.t)[i];b.room&&t!==b.room&&(b.room=null,b.st.goHome()),t&&pv(i)}He()}}function Ha(i){if(bt(".tip")?.remove(),b.mode!=="model"||b.st.fp||bt(".sheet")||bt("#say"))return;if(!i&&b.sel&&!b.C.s.night){let e=b.C.pinned(b.sel,b.t),n=b.C.at(b.t)[b.sel];i=e?`That is where ${Us(b.sel)} was found.`:`Tap a room to put ${Us(b.sel)} ${n?"somewhere else":"there"} at ${b.C.d.times[b.t]}.`}if(i=i||b.tipq,!i)return;let t=Fe(`<div class="tip">${pn(i)}</div>`);t.style.bottom=bt("#dock").offsetHeight+2+"px"}function Pr(){let i=b.C;if(i.d.id!==1)return b.tipq=null,Ha();let t=i.s;b.tipq=t.heard.length?!t.found.length&&!b.room?"Tap a room to look inside it.":t.found.length?t.found.length&&!t.broken.length&&t.found.length<4?"Drag to turn the model. Pinch to come closer.":null:"The brass rings are things worth a closer look.":"Start by questioning somebody.",Ha()}function up(){let i=b.mode==="model"&&b.room&&!b.st.fp&&!bt(".sheet")&&!bt("#say")&&!bt(".page")&&b.sv.opt.marks,t=b.D||={};if(!i){for(let n in t)t[n].remove(),delete t[n];return}let e=b.st.room(b.room).b;for(let[n,s]of Object.entries(b.st.ev)){let r=s.m.getWorldPosition(new F);r.y+=s.cy??.1;let a=s.m.position;if(!(a.x>e[0]-.1&&a.x<e[0]+e[3]+.1&&a.y>e[1]-.1&&a.y<e[1]+e[4]&&s.m.visible&&b.C.evOn(n)&&!b.C.s.found.includes(n))){t[n]?.remove(),delete t[n];continue}let c=b.st.scr(r);t[n]||=Fe('<i class="dot"></i>'),t[n].style.left=c[0]+"px",t[n].style.top=c[1]+"px"}}function pv(i){Jn();let t=b.C,e=t.pinned(i,b.t),n=bc(b.t).includes(i),s=Fe(`<div id="pop">${n?"":'<button class="btn" data-a="s">Stand here</button>'}${i===t.d.victim||t.d.people[i].mute?"":'<button class="btn" data-a="q">Question</button>'}${e||t.s.night?"":'<button class="btn" data-a="r">Take out</button>'}</div>`);if(!s.children.length){s.remove();return}b.pop={p:i,n:s},_u(),s.onclick=r=>{let a=r.target.closest("button")?.dataset.a;Ct.play("tap"),Jn(),a==="s"&&dp(i),a==="q"&&(b.sel=null,Mu(i)),a==="r"&&(t.put(i,b.t,null),Si(),b.sel=null,He())}}function _u(){let i=b.st.scr(b.st.figs[b.pop.p].position.clone().add(new F(0,1.85,0))),t=b.pop.n.offsetWidth/2+8;b.pop.n.style.left=Math.min(innerWidth-t,Math.max(t,i[0]))+"px",b.pop.n.style.top=Math.max(120,i[1])+"px"}var Jn=()=>{b.pop?.n.remove(),b.pop=null};function dp(i){let t=b.C.at(b.t)[i];if(!t)return;b.sel=null,b.st.flush();let e=b.C.d.sights.find(n=>n.who===i&&n.room===t&&(n.t===void 0||n.t===b.t))||b.C.d.sights.find(n=>n.who===i&&n.room===t);Ct.play("enter"),b.st.enter(i,e?.yaw??null,e?.pitch??0,e?.fov??62),bt("#acts").classList.add("hid"),bt("#chips").classList.add("hid"),He(),fp(),pp()}function fp(){bt("#fpb")?.remove();let i=b.st.fp.p,t=Fe(`<div id="fpb"><div style="display:flex;gap:14px;align-items:center;justify-content:space-between"><p style="font-size:1.02em">Where ${Us(i)} stood at ${b.C.d.times[b.t]}</p><button class="btn brass">Step back</button></div></div>`,bt("#dock"));bt("button",t).onclick=()=>{Ct.play("tap"),Fs()}}function pp(){clearTimeout(b.sg);let i=b.st.fp,t=b.C.at(b.t)[i.p],e=b.C.d.sights.find(n=>n.who===i.p&&n.room===t&&(n.t===void 0||[].concat(n.t).includes(b.t))&&b.C.evOn(n.gives));if(!(!e||b.C.s.found.includes(e.gives))){if(e.also&&Object.entries(e.also).some(([n,s])=>b.C.at(b.t)[n]!==s)){b.sg=setTimeout(()=>b.st.fp===i&&Zn("Something is missing","",`<p style="padding-bottom:14px">${pn(e.miss)}</p>`,{close:()=>He()}),b.fast?0:1600);return}b.sg=setTimeout(()=>{b.st.fp===i&&(b.st.to("look",900,n=>{i.yaw+=(e.yaw-i.yaw)*n*.2,i.pitch+=((e.pitch||0)-i.pitch)*n*.2}),gp(e.gives))},b.fast?0:2200)}}function Fs(){if(clearTimeout(b.sg),!b.st.fp)return;let i=b.st.pre;b.st.leave(),Object.assign(b.st.w,i),bt("#fpb")?.remove(),bt("#acts")?.classList.remove("hid"),bt("#chips")?.classList.remove("hid"),bt(".sheet")?.remove(),Si(),He()}function Zn(i,t,e,n={}){bt(".sheet")?.remove(),Jn(),bt(".tip")?.remove();let s=Fe(`<section class="sheet ${n.cls||""}" role="dialog" aria-label="${i}"><header><div><h3>${i}</h3>${t?`<p>${t}</p>`:""}</div><button class="x" aria-label="${n.back?"Back":"Close"}">${n.back?ka.back:ka.x}</button></header><div class="scroll">${e}</div></section>`),r=()=>{s.remove(),n.close?n.close():He()};return s.close=r,bt(".x",s).onclick=()=>{Ct.play("paper"),r()},Ct.play("paper"),s}function mp(i){b.sel=null,!(!b.C.d.evidence[i]||!b.C.evOn(i))&&(b.st.ev[i]&&(b.st.lookEv(i),b.st.ins=yp()?{b:0,t:0,r:Math.min(460,innerWidth*.52)}:{b:250,t:40}),gp(i))}function gp(i){let t=b.C.find(i),e=b.C.d.evidence[i];t&&Ct.play("find");let n=Zn(e.name,"",`<p>${pn(e.text)}</p>`,{cls:"card",close:()=>{Ya(),b.st.fp||(b.room?b.st.lookRoom(b.room):b.st.goHome()),He(),Pr()}});return n.style.setProperty("--mh","46%"),b.save(),n}function xp(){let i=b.C,t=Zn("Findings",`${i.s.found.length} of ${i.evTotal()}`,i.s.found.length?i.s.found.map(e=>`<div class="item"><b>${i.d.evidence[e].name}</b><span>${pn(i.d.evidence[e].text)}</span></div>`).join(""):'<p class="muted" style="padding-bottom:12px">Nothing yet. Tap a room in the model, then tap anything that looks out of place.</p>')}function mv(){let i=b.C,t=Zn("Who do you want to question?","",Object.entries(i.d.people).filter(([e,n])=>e!==i.d.victim&&!n.mute).map(([e,n])=>{let s=i.lines(e).filter(r=>!i.s.heard.includes(r.id)).length;return`<button class="item p" data-p="${e}"><img alt="" src="${Bi[e]}"><div><b>${n.full}</b><span>${n.job}${s?`. ${i.s.met.includes(e)?"Something new to say":"Not questioned yet"}`:""}</span></div></button>`}).join(""));t.onclick=e=>{let n=e.target.closest("[data-p]")?.dataset.p;n&&(Ct.play("tap"),t.remove(),Mu(n))}}var yp=()=>innerWidth>=900||innerWidth/innerHeight>1.3,wu=()=>yp()?{b:0,t:0,r:Math.min(460,innerWidth*.52)}:{b:Math.round(innerHeight*.5),t:0};async function Mu(i){let t=b.C;i===t.d.victim||t.d.people[i].mute||(b.st.fp&&Fs(),b.mode="talk",bt("#dock").classList.add("hid"),bt("#top").classList.add("hid"),bt(".tip")?.remove(),Jn(),b.sel=null,b.st.flush(),b.st.talk(i),Ct.music("talk"),Ct.hello(i),b.st.ins=wu(),t.s.met.includes(i)||t.s.met.push(i),b.st.nod(t.d.people[i].mood||"calm"),Ga(i))}function gv(){b.st.untalk(),b.mode="model",bt("#dock")?.classList.remove("hid"),bt("#top")?.classList.remove("hid"),Ct.music(b.C.d.music||"case"),Ya(),Si(0),b.st.flush(),He(),Pr()}function Ga(i,t){let e=b.C,n=e.lines(i),s=e.s.heard.some(l=>e.line(l)?.by===i)?n.filter(l=>!e.s.heard.includes(l.id)).map(l=>l.id):[],r=Zn(e.d.people[i].full,e.d.people[i].job,"",{close:gv});r.style.setProperty("--mh","54%");let a=bt(".scroll",r),o=l=>{a.innerHTML=n.map(c=>{let u=e.s.broken.includes(c.id),f=c.claim&&!u&&e.agrees(c.id);return`<div class="stmt ${u?"cut":""} ${s.includes(c.id)?"new":""}"><button data-l="${c.id}" style="width:100%" aria-expanded="${l===c.id}"><span class="typed">${pn(c.text)}</span>${f?'<span class="ok">The model agrees with this</span>':""}</button>${l===c.id&&!u?`<div class="row">${c.claim?`<button class="sbtn" data-a="see">Show me</button>${e.s.night?"":`<button class="sbtn f" data-a="take" ${f?"disabled":""}>Place as told</button>`}`:""}<button class="sbtn r" data-a="no">Challenge</button></div>`:""}</div>`}).join("")+(e.s.heard.length<3?'<p class="sub">Tap a sentence to place it in the model, or to challenge it.</p>':"")};o(t);for(let l of n)e.s.heard.includes(l.id)||e.s.heard.push(l.id);b.save(),a.onclick=l=>{let c=l.target.closest("button");if(!c)return;if(c.dataset.l){Ct.play("tap"),t=t===c.dataset.l?null:c.dataset.l,b.st.nod(e.d.people[i].mood||"calm"),o(t),bt("[aria-expanded=true]",a)?.parentElement.scrollIntoView({block:"nearest"});return}let u=c.dataset.a;u==="take"&&(e.accept(t),Ct.play("place",.8),b.save(),o(t)),u==="see"&&(Ct.play("tap"),xv(i,t)),u==="no"&&(Ct.play("tap"),yv(i,t))}}async function xv(i,t){let e=b.C,n=e.line(t);bt(".sheet")?.remove(),b.st.untalk(),b.mode="ghost",b.st.ins={b:150,t:30},b.st.goHome(0),Object.assign(b.st.o,b.st.w);let s=[...new Set(n.claim.map(d=>d.who))],r=[...new Set(n.claim.flatMap(d=>d.t))].sort(),a=Fe(`<div id="say"><div><div class="plain"><h4></h4><p class="typed" style="color:#cfc8f2;font-size:1em">${pn(n.text)}</p></div></div><i class="go"></i></div>`);a.classList.add("rdy");let o=0,l=d=>s.forEach(p=>{b.st.figs[p].userData.m.userData.u.uGhost.value=d}),c=()=>{let d=r[o],p={...e.at(d)};for(let g of n.claim)g.t.includes(d)&&(p[g.who]=g.room);b.st.place(p,{down:bc(d).filter(g=>p[g])}),b.st.state(d),Ct.play("tick"),bt("h4",a).textContent=`${e.d.times[d]}, as ${Us(i)} tells it`};l(1),c();let u=()=>{clearInterval(h),l(0),a.remove(),b.mode="talk",b.st.state(b.t),Si(0),b.st.flush(),b.st.talk(i),b.st.ins=wu(),Ga(i,t)},f=()=>{++o<r.length?c():u()},h=setInterval(f,1900);a.onclick=u}function yv(i,t){let e=b.C,n=e.line(t),s=e.lines().filter(a=>a.id!==t&&!e.s.broken.includes(a.id)&&e.s.heard.includes(a.id)),r=Zn("What proves it wrong?","",`<p class="typed" style="padding-bottom:6px">${pn(n.text)}</p>${e.s.found.length?'<p class="sub">Your findings</p>':""}${e.s.found.map(a=>`<button class="item" data-x="${a}"><b>${e.d.evidence[a].name}</b><span>${pn(e.d.evidence[a].text)}</span></button>`).join("")}${s.length?'<p class="sub">What has been said</p>':""}${s.map(a=>`<button class="item" data-x="${a.id}"><b>${Us(a.by)}</b><span class="typed">${pn(a.text)}</span></button>`).join("")}${!s.length&&!e.s.found.length?'<p class="sub">You have nothing to put against it yet. Look through the rooms, or hear somebody else first.</p>':""}`,{back:1,close:()=>Ga(i,t)});r.style.setProperty("--mh","62%"),r.onclick=async a=>{let o=a.target.closest("[data-x]")?.dataset.x;if(!o)return;r.remove();let l=e.challenge(t,o);if(b.save(),l.ok)Ct.play("break"),b.st.sh=.5,b.st.ins={b:200,t:0},await Hi(l.br.say),Ct.play("pen");else if(l.near)await Hi([{who:"you",text:l.near}]);else{Ct.play("wrong"),b.st.ins={b:200,t:0};let c=e.d.people[i].deny||["That does not prove anything.","I do not see what one has to do with the other.","You will have to do better than that."];await Hi([{who:i,mood:"sly",text:c[e.s.slips%c.length]}])}b.st.ins=wu(),b.st.nod("calm"),Ga(i,l.ok?null:t)}}async function vp(){let i=b.C;if(i.empty()){Ct.play("wrong");let s=i.d.times.findIndex((a,o)=>Object.values(i.at(o)).some(l=>!l)),r=Object.entries(i.at(s)).filter(([,a])=>!a).map(([a])=>Us(a));return b.room&&(b.room=null,b.st.goHome()),Ir(s),He(),Ha(`${r.length>1?r.slice(0,-1).join(", ")+" and "+r.at(-1)+" have":r[0]+" has"} no place yet at ${i.d.times[s]}.`)}b.mode="cin",b.room=null,b.sel=null,Jn(),bt(".tip")?.remove(),bt("#dock").classList.add("hid"),b.st.ins={b:60,t:60},b.st.goHome(700);let e=Fe('<div id="cin"><div class="h"></div><p></p></div>');Ct.play("wind");for(let s=0;s<i.T;s++)b.t=s,bt(".h",e).textContent=i.d.times[s],Si(),b.st.state(s),Ct.play("tick"),await Wa(1050);let n=i.run();e.remove(),b.mode="model",bt("#dock").classList.remove("hid"),Ya(),He(),b.st.goHome(600),n.ok?(Ct.play("solved"),await Hi([{who:"you",text:"It holds. Everybody is where they have to be, and every lie has somewhere to fall."}]),qa()):(Ct.play("wrong"),await Hi([{who:"you",text:n.wrong<=2?"Almost. One or two of these figures are somewhere they could not have been.":n.wrong<=4?"No. Three or four of these places are wrong. Somebody's word is still standing in for the truth.":"This is their story, not the night. Too much of it cannot be true."}]),He())}function qa(){let i=b.C,t=i.d.accuse,e={who:null,how:null,why:null},n={who:()=>e.who?i.d.people[e.who].full:"Who",how:()=>e.how?t.how.opts[e.how]:"what",why:()=>e.why?t.why.opts[e.why]:"why"},s=Object.keys(i.d.people).filter(o=>o!==i.d.victim&&!i.d.people[o].never),r=()=>{let o=Zn("Name the killer","",`<p class="acc"><button data-k="who" class="${e.who?"":"un"}">${n.who()}</button> ${t.verb||"killed "+i.d.people[i.d.victim].full} ${t.how.q} <button data-k="how" class="${e.how?"":"un"}">${n.how()}</button>, ${t.why.q} <button data-k="why" class="${e.why?"":"un"}">${n.why()}</button>.</p><button class="sbtn f" style="width:100%;min-height:50px;text-align:center" data-go="1" ${e.who&&e.how&&e.why?"":"disabled"}>Tell the lieutenant</button>`);o.onclick=l=>{let c=l.target.closest("button");c?.dataset.k?(Ct.play("tap"),a(c.dataset.k)):c?.dataset.go&&(o.remove(),bp(e))}},a=o=>{let l=o==="who"?Object.fromEntries(s.map(f=>[f,i.d.people[f].full])):t[o].opts,c=Object.keys(l).sort((f,h)=>l[f]<l[h]?-1:1),u=Zn({who:"Who did it?",how:"With what?",why:"Why?"}[o],"",c.map(f=>o==="who"?`<button class="item p" data-o="${f}"><img alt="" src="${Bi[f]}"><b>${l[f]}</b></button>`:`<button class="item" data-o="${f}"><b>${l[f][0].toUpperCase()+l[f].slice(1)}</b></button>`).join(""),{back:1,close:r});u.onclick=f=>{let h=f.target.closest("[data-o]")?.dataset.o;h&&(Ct.play("tap"),e[o]=h,r())}};r()}async function bp(i){let t=b.C,e=t.accuse(i);if(b.save(),!e.ok)return Ct.play("wrong"),await Hi([{who:"tomas",text:e.bad.includes("who")?`${t.d.people[i.who].full}? Look at where your own model puts ${t.d.people[i.who].fem?"her":"him"} when ${t.d.people[t.d.victim].name} died. I will not hang somebody on that.`:e.bad.length>1?"You have the right person. But the judge will ask me how and why, and those two answers will not survive him.":e.bad[0]==="how"?"The person and the reason, yes. Not the weapon. Look at it again.":"The person and the weapon, yes. But that is not the reason. Look at it again."}]),qa();await _p(),await vv()}async function _p(){let i=b.C,t=i.d.reveal,e=b.st;b.mode="cin",b.sel=b.room=null,Lr(),Ct.music("reveal"),e.ins={b:0,t:0};let n=Fe('<div id="cin" role="button" tabindex="0"><div class="h"></div><p aria-live="polite"></p></div>'),s=[];for(let r of t){n.style.visibility="hidden";let a={...Object.fromEntries(Object.keys(i.d.people).map(l=>[l,i.d.truth[l][r.t]])),...r.pos||{}};r.down?s=r.down:i.d.truth&&r.t>=i.d.deadFrom&&(s=[i.d.victim]),b.t=r.t,e.state(r.t),e.wear(r.wear),e.place(a,{glide:1,ms:1200,down:s,land:!1}),e.focus=.28,e.lookRoom(r.room,{az:r.az,el:r.el??.14,ms:1700,x:r.x}),e.w.d*=r.z||1,await Wa(r.fx?900:700),n.style.visibility="",bt(".h",n).textContent=i.d.times[r.t],bt("p",n).innerHTML=pn(r.text),r.fx==="blow"?(Ct.play("blow"),e.sh=1.2,_e.uFlash.value=1.4,e.to("fl",700,l=>{_e.uFlash.value=1.4*(1-l)})):r.fx==="song"?Ct.music("song"):r.fx&&(Ct.play(r.fx),r.do?.(e));let o=e.w.az;e.to("drift",9e3,l=>{b.mode==="cin"&&(e.w.az=o+l*.12)}),await new Promise(l=>{let c=setTimeout(u,b.fast?0:2600+r.text.length*52);function u(){clearTimeout(c),n.onclick=n.onkeydown=null,l()}let f=performance.now();n.onclick=n.onkeydown=()=>performance.now()-f>500&&u()})}n.remove(),e.wear(),e.focus=void 0,b.mode="scene",e.goHome(1600),e.ins={b:190,t:0},await Hi(i.d.close)}async function vv(){let i=b.C,[t,e]=i.grade(),n=i.d.id;b.sv.n=Math.max(b.sv.n,n+1),b.save(),Ct.play("solved");let s=Fe(`<div class="page"><div><div class="mid"><p style="color:var(--dim)">${i.d.title}</p><div class="stampt" style="margin:6px 0 8px">${t}</div><p>${e}</p><p style="color:var(--dim);margin:16px 0 26px">${i.s.slips?`${i.s.slips} false ${i.s.slips>1?"steps":"step"}`:"No false steps"}, ${i.s.hints?`${i.s.hints} ${i.s.hints>1?"hints":"hint"}`:"no hints"}, ${i.s.found.length} of ${i.evTotal()} findings.</p><button class="btn brass" style="width:100%">${n<ki.length?"Put the model away":"Go to the gate"}</button></div></div></div>`);await new Promise(r=>{bt("button",s).onclick=()=>{Ct.play("tap"),r()}}),await un(!0),s.remove(),n<ki.length?(b.sv.seen["after"+n]||(await vc("after"+n),b.sv.seen["after"+n]=1,b.save()),Xa(n+1)):await Su()}async function Su(){await vc("ending");let i=Fe(`<div class="page" style="background:#0b1517"><div><div class="mid"><h2>Small Hours</h2><p style="margin:14px 0 26px">${pn(Fa.credits)}</p><button class="btn brass" style="width:100%">Back to the workbench</button></div></div></div>`);Va.append(bt("#fx")||""),await un(!1),bt("button",i).onclick=async()=>{await un(!0),await yc(),await un(!1)}}async function wp(){let i=b.C,t=i.hint();if(!t)return;Ct.play("tap");let e=i.s.hk||={},n=t[0],s=e[n]||0,r=Zn("A nudge from the lieutenant","",t.slice(0,s).map(o=>`<p style="padding-bottom:12px">${pn(o)}</p>`).join("")+(s<t.length?`<button class="sbtn f" style="width:100%;min-height:50px;text-align:center">${["Give me a nudge","Say a little more","Just tell me"][s]}</button><p class="sub">The first nudge is free. After that, hints count toward how clean your work is, and nothing else.</p>`:"")),a=bt(".sbtn",r);a&&(a.onclick=()=>{e[n]=s+1,s&&i.s.hints++,b.save(),wp()})}function bv(){Ct.play("tap");let i=Zn("Menu","",'<button class="item" data-a="how"><b>How this works</b></button><button class="item" data-a="set"><b>Settings</b></button><button class="item" data-a="re"><b>Start this case again</b></button><button class="item" data-a="out"><b>Leave the workbench</b><span>Your progress is saved on this device.</span></button>');i.onclick=async t=>{let e=t.target.closest("[data-a]")?.dataset.a;e&&(Ct.play("tap"),i.remove(),e==="set"&&Mp(),e==="how"&&_v(),e==="out"&&(b.st.fp&&Fs(),await un(!0),await yc(),await un(!1)),e==="re"&&await bu("Start this case again?","The figures go back in the tray and your findings are cleared.","Start again")&&(b.st.fp&&Fs(),delete b.sv.cases[b.C.d.id],b.save(),Xa(b.C.d.id)))}}function _v(){Zn("How this works","",`${[["Question","Hear what each person says. Tap a sentence to place it in the model, or to challenge it with something that proves it false."],["Look","Tap a room to come closer. Tap anything with a brass ring to examine it."],["Place","Tap a person below, then a room, to say where they were at that time. You can also drag a figure to another room."],["Stand here","Tap a figure in the model to see the room through their eyes. People are often honest about things they could not have seen."],["Run the night","When everyone has a place at every time, run it. If nothing contradicts, you can name the killer."]].map(([i,t])=>`<div class="item"><b>${i}</b><span>${t}</span></div>`).join("")}`)}function Mp(){let i=b.sv.opt,t=Zn("Settings","",`<label class="set">Music<input type="range" min="0" max="1" step=".05" value="${i.music}" data-k="music"></label><label class="set">Sounds<input type="range" min="0" max="1" step=".05" value="${i.sound}" data-k="sound"></label><label class="set">Text size<input type="range" min=".9" max="1.3" step=".05" value="${i.text}" data-k="text"></label><div class="set"><span>Ring the things worth examining</span><button class="sw" role="switch" aria-label="Ring the things worth examining" aria-checked="${i.marks}"></button></div>${b.mode==="title"?'<div class="set"><span>Forget all progress</span><button class="sbtn r">Erase</button></div>':""}`,{close:()=>b.C&&He()});t.oninput=n=>{let s=n.target.dataset.k;s&&(i[s]=+n.target.value,yu(),Ct.start())},bt(".sw",t).onclick=n=>{i.marks=!i.marks,n.target.setAttribute("aria-checked",i.marks),Ct.play("tap"),yu()};let e=bt(".sbtn.r",t);e&&(e.onclick=async()=>{if(t.remove(),await bu("Forget all progress?","Every case goes back in its box. This cannot be undone.","Erase it")){try{localStorage.removeItem(xu)}catch{}location.reload()}})}function wv(){let i=bt("#c"),t=new Map,e=0,n=0,s=null,r,a;i.onpointerdown=l=>{if(i.setPointerCapture(l.pointerId),t.set(l.pointerId,[l.clientX,l.clientY]),b.act=zi,n=0,r=l.clientX,a=l.clientY,t.size===2){let[c,u]=[...t.values()];e=Math.hypot(c[0]-u[0],c[1]-u[1]),n=99,s=null}else if(b.mode==="model"&&!b.st.fp&&!b.C.s.night){let c=b.st.pickFig(r,a);s=c&&!b.C.pinned(c,b.t)?{f:c}:null}},i.onpointermove=l=>{let c=t.get(l.pointerId);if(!c)return;b.act=zi;let u=l.clientX-c[0],f=l.clientY-c[1];if(t.set(l.pointerId,[l.clientX,l.clientY]),n+=Math.abs(u)+Math.abs(f),!!["model","title","brief","talk","ghost"].includes(b.mode)){if(t.size===2){let[h,d]=[...t.values()],p=Math.hypot(h[0]-d[0],h[1]-d[1]);e&&b.st.zoom((b.st.fp,e/p)),e=p,b.st.pan(u/2,f/2);return}if(b.mode==="talk"){let h=b.st.tk;h&&(h.f.rotation.y+=u*.008,b.st.dirty=1);return}if(b.mode==="title"){b.st.w.az=Math.max(-.7,Math.min(.7,b.st.w.az-u*.003));return}if(s&&n>9){Jn();let h=b.st,d=h.figs[s.f];s.on||(s.on=1,Ct.play("lift",.6),b.sel=s.f,He(),Ha("Let go over a room."));let p=h.ray(l.clientX,l.clientY-34),g=new Tn(new F(0,0,1),-(h.bb.max.z+.5)),m=p.ray.intersectPlane(g,new F);m&&(h.an=h.an.filter(x=>x.id!=="F"+s.f),d.position.set(m.x,m.y-.9,m.z),d.rotation.set(0,0,u*.01),h.dirty=1);return}n>6&&b.st.orbit(u,f)}};let o=l=>{if(t.has(l.pointerId)){if(t.delete(l.pointerId),e=0,s?.on){let c=s.f,u=b.st.pickRoom(l.clientX,l.clientY-34)||b.st.pickRoom(l.clientX,l.clientY);s=null,b.sel=null,l.type==="pointerup"&&b.C.put(c,b.t,u),Si(),He(),Pr();return}s=null,n<10&&l.type==="pointerup"&&Sp(l.clientX,l.clientY)}};i.onpointerup=o,i.onpointercancel=o,i.onwheel=l=>{l.preventDefault(),b.act=zi,b.mode==="model"&&b.st.zoom(Math.exp(l.deltaY*.0011))},i.addEventListener("wheel",l=>l.preventDefault(),{passive:!1}),document.addEventListener("gesturestart",l=>l.preventDefault()),document.addEventListener("dblclick",l=>l.preventDefault());for(let l of["click","touchend","keydown"])addEventListener(l,()=>Ct.start(),{passive:!0});addEventListener("keydown",l=>{if(b.mode!=="model"||bt(".page")){l.key==="Escape"&&bt(".sheet .x")?.click();return}if(l.key==="ArrowRight"&&Ir(Math.min(b.C.T-1,b.t+1)),l.key==="ArrowLeft"&&Ir(Math.max(0,b.t-1)),l.key==="Escape"){let c=bt(".sheet .x");c?c.click():b.st.fp?Fs():b.room?bt("#home").click():za(null)}}),document.addEventListener("visibilitychange",()=>Ct.hide(document.hidden))}function Sp(i,t){if(b.mode!=="model")return;let e=bt(".sheet");if(e){e.close();return}if(b.st.fp)return;if(b.sel&&!b.C.s.night){let a=b.st.pickRoom(i,t);if(b.st.pickFig(i,t)===b.sel)return za(null);if(a){let l=b.sel;b.C.put(l,b.t,a)?(b.sel=null,Jn(),Si(),He(),Pr()):(Ct.play("wrong"),b.sel=null,Jn(),He());return}Jn(),b.sel=null,He();return}let n=b.st.pickEv(i,t,b.room?34:18,b.room),s=b.st.pickFig(i,t);if(n&&b.C.evOn(n)&&(b.room||!s))return mp(n);if(s)return Ct.play("lift",.5),za(s);let r=b.st.pickRoom(i,t);Jn(),b.sel=null,r&&r!==b.room?(Ct.play("tap"),b.room=r,b.st.lookRoom(r),He(),Pr()):He()}Object.assign(b,{A:Ct,play:Xa,scene:vc,title:yc,ending:Su,interview:Mu,stmts:Ga,time:Ir,pick:za,tap:Sp,stand:dp,back:Fs,run:vp,accuse:qa,verdict:bp,findings:xp,examine:mp,sync:He,Case:Ar,CASES:ki,hud:vu,put:Si,reveal:_p,cabinet:hp,U:_e});uv().catch(i=>{console.error(i),bt("#load").innerHTML=`<p>The model would not open.</p><p style="font-size:.9em">${String(i.message||i).slice(0,140)}</p><button class="btn line" onclick="location.reload()">Try again</button>`});})();
