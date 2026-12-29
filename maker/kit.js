import * as T from 'three';
import {RoundedBoxGeometry as RB} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
export const PI=Math.PI,{sin,cos,min,max,abs,floor,sqrt,exp}=Math;
export const cl=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sg=(t,a,b)=>cl((t-a)/(b-a)),ss=x=>x*x*(3-2*x),S=(t,a,b)=>ss(sg(t,a,b));
export const back=x=>1+2.7*(x-1)**3+1.7*(x-1)**2,rnd=i=>{const v=sin(i*127.1+11.7)*43758.5453;return v-floor(v)};
export const sc=new T.Scene();
const lam=({roughness,metalness,...o})=>new T.MeshLambertMaterial(o);
export const M=(c,o={})=>lam({color:c,...o});
export const add=(p,g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
const gc={};export const box=(p,w,h,d,m,x=0,y=0,z=0,r=.05)=>{r=min(r,w/2.1,h/2.1,d/2.1);const k=[w,h,d,r].join();return add(p,gc[k]||(gc[k]=r<.031?new T.BoxGeometry(w,h,d):new RB(w,h,d,r<.09?1:2,r)),m,x,y,z)};
export const cv=(w,h,f,o={})=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;if(o.rep)t.repeat.set(...o.rep);return t};
await document.fonts.load('60px P');
const nz=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd(i)>.5?'255,255,255':'0,0,0'},${a*rnd(i+3)})`;const s=2+rnd(i+7)*5;g.fillRect(rnd(i+11)*w,rnd(i+17)*h,s,s)}};
export const pat={
 siding:(c)=>(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<8;i++){const y=i*h/8,G=g.createLinearGradient(0,y,0,y+h/8);G.addColorStop(0,'rgba(0,0,0,.42)');G.addColorStop(.16,'rgba(255,255,255,.1)');G.addColorStop(1,'rgba(0,0,0,.06)');g.fillStyle=G;g.fillRect(0,y,w,h/8)}},
 brick:(c)=>(g,w,h)=>{g.fillStyle='#8d8290';g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let k=-1;k<4;k++){g.fillStyle=c;g.fillRect(k*w/4+(r%2)*w/8+3,r*h/8+3,w/4-6,h/8-6);g.fillStyle=`rgba(0,0,0,${.25*rnd(r*7+(k+4)%4+(r%2?3:0))})`;g.fillRect(k*w/4+(r%2)*w/8+3,r*h/8+3,w/4-6,h/8-6)}},
 shingle:(c)=>(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let r=0;r<8;r++){g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,r*h/8,w,5);for(let k=0;k<6;k++)g.fillRect(k*w/6+(r%2)*w/12,r*h/8,3,h/8)}},
 tile:(g,w,h)=>{g.fillStyle='#9a9db0';g.fillRect(0,0,w,h);nz(g,w,h,500,.09);g.strokeStyle='rgba(20,20,45,.65)';g.lineWidth=7;g.strokeRect(0,0,w,h)},
 road:(g,w,h)=>{g.fillStyle='#3b3f55';g.fillRect(0,0,w,h);nz(g,w,h,2600,.13)},
 grass:(g,w,h)=>{g.fillStyle='#3f8f45';g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){g.fillStyle=rnd(i)>.5?'rgba(20,70,30,.35)':'rgba(140,220,110,.22)';g.fillRect(rnd(i+1)*w,rnd(i+2)*h,3,9)}},
 plank:(g,w,h)=>{g.fillStyle='#8a5a35';g.fillRect(0,0,w,h);for(let i=0;i<5;i++){g.fillStyle=`rgba(0,0,0,${.2*rnd(i)})`;g.fillRect(i*w/5,0,w/5,h);g.fillStyle='rgba(30,12,4,.8)';g.fillRect(i*w/5,0,4,h);g.fillRect(i*w/5,rnd(i+5)*h,w/5,4)}},
 paper:(a,b)=>(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=b;for(let i=0;i<4;i++)g.fillRect(i*w/4,0,w/8,h)},
 bark:(g,w,h)=>{g.fillStyle='#5c3d2a';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.fillStyle=`rgba(0,0,0,${.3*rnd(i)})`;g.fillRect(rnd(i+4)*w,0,3+rnd(i)*8,h)}}};
export const TX=(f,rx,ry,o={})=>lam({map:cv(256,256,f,{rep:[rx,ry]}),...o});
const rad=cv(256,256,(g)=>{const G=g.createRadialGradient(128,128,0,128,128,128);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.35,'rgba(255,255,255,.55)');G.addColorStop(.75,'rgba(255,255,255,.12)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(0,0,256,256)});
export const glowM=(c,o=1)=>new T.MeshBasicMaterial({map:rad,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false});
export const noSh=m=>{m.castShadow=m.receiveShadow=false;return m};
// ---------- characters
export const chars=[];
export function mk(o){const root=new T.Group(),piv=new T.Group(),b=new T.Group();sc.add(root);root.add(piv);piv.add(b);piv.position.y=1.5;b.position.y=-1.5;
 const sk=M(o.skin,{roughness:.7}),tp=o.topM||M(o.top),pt=M(o.legs),sh=M(o.shoe||0xe8e8ee),sl=o.sleeve?M(o.sleeve):tp;const tw=o.tw||1.22;
 box(b,tw,1.12,.64,tp,0,1.58,0,.07);
 const lm=(x,y,w,h,m1,m2,fh,ft)=>{const g=new T.Group();g.position.set(x,y,0);box(g,w,h-fh+.02,w*1.02,m1,0,-(h-fh)/2+.04,0,.06);box(g,w*(ft?1.04:.94),fh,w*(ft?1.3:.94),m2,0,-h+fh/2+.04,ft?.07:0,.06);b.add(g);return g};
 const ax=tw/2+.235,aL=lm(ax,2.08,.44,1.14,sl,sk,.28),aR=lm(-ax,2.08,.44,1.14,sl,sk,.28),lL=lm(.3,1.0,.56,1.02,pt,sh,.24,1),lR=lm(-.3,1.0,.56,1.02,pt,sh,.24,1);
 const hd=new T.Group();hd.position.y=2.16;b.add(hd);box(hd,1.04,.96,.94,sk,0,.5,0,.13);const hr=M(o.hair,{roughness:.9});
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const fm=new T.MeshLambertMaterial({map:t,transparent:true,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.12});const fp=noSh(new T.Mesh(new T.PlaneGeometry(.92,.92),fm));fp.position.set(0,.47,.474);hd.add(fp);
 const ch={root,hd,b,aL,aR,lL,lR,fm,k:o.k||1,seed:chars.length*1.37,sk};
 if(o.deco)o.deco({b,hd,hr,sk,tp,aL,aR,lL,lR,ch});
 let lf='';const face=(e,em)=>{fm.emissiveIntensity=em;if(e===lf)return;lf=e;draw(g,...e.split('|'),o);t.needsUpdate=true};
 ch.at=(x,y,z,p={})=>{root.visible=true;const q={yaw:0,lean:0,roll:0,sq:1,af:0,ao:.05,bf:0,bo:.05,lf:0,rf:0,hx:0,hy:0,hz:0,f:'neu|open|flat',em:.12,...p};root.position.set(x,y,z);root.rotation.set(q.lean,q.yaw,q.roll,'YXZ');piv.rotation.set(q.flip||0,q.spin||0,0);hd.scale.setScalar(q.hs||1);hd.position.y=2.16+(q.nk||0);const s=ch.k*(q.k||1),i=s/sqrt(q.sq);ch.pos=[x,y,z];ch.S=s;ch.yaw=q.yaw;root.scale.set(i,s*q.sq,i);aL.rotation.set(-q.af,0,q.ao);aR.rotation.set(-q.bf,0,-q.bo);lL.rotation.x=-q.lf;lR.rotation.x=-q.rf;hd.rotation.set(q.hx,q.hy,q.hz,'YXZ');
  let f=q.f;const bl=(ch.T+ch.seed)%2.9;if(bl<.11&&/\|(open|worry|side|up|down|star)\|/.test(f)&&!q.noblink)f=f.replace(/\|\w+\|/,'|shut|');face(f,q.em);return ch};
 root.traverse(m=>m.layers.set(1));chars.push(ch);return ch}
export const walk=(ph,k=.55)=>({lf:sin(ph)*k,rf:-sin(ph)*k,af:-sin(ph)*k*.8,bf:sin(ph)*k*.8}),wy=(ph,k=1)=>abs(cos(ph))*.07*k;
function draw(g,br,ey,mo,o){g.clearRect(0,0,512,512);g.lineCap='round';g.lineJoin='round';const D='#1c1220',E=[158,354],ic=o.iris||'#5b3a22';
 const ln=(w,c,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);p.length==4?g.lineTo(p[2],p[3]):g.quadraticCurveTo(...p.slice(2));g.stroke()};
 const eye=(x,dx=0,dy=0)=>{g.save();g.beginPath();g.ellipse(x+dx,232+dy,37,53,0,0,7);g.fillStyle=D;g.fill();g.clip();const G=g.createLinearGradient(0,215+dy,0,290+dy);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,ic);g.fillStyle=G;g.fillRect(x-60+dx,170+dy,120,130);g.fillStyle='#fff';g.beginPath();g.ellipse(x+dx+11,207+dy,13,17,0,0,7);g.fill();g.globalAlpha=.7;g.beginPath();g.arc(x+dx-13,254+dy,7,0,7);g.fill();g.restore();if(o.lash){const s=x<256?-1:1;ln(9,D,x+dx+s*30,196+dy,x+dx+s*54,180+dy);ln(9,D,x+dx+s*36,214+dy,x+dx+s*60,206+dy)}};
 if(ey=='open'||ey=='worry')E.forEach(x=>eye(x));if(ey=='side')E.forEach(x=>eye(x,-20,2));if(ey=='sideR')E.forEach(x=>eye(x,20,2));if(ey=='up')E.forEach(x=>eye(x,0,-20));if(ey=='down')E.forEach(x=>eye(x,0,22));
 if(ey=='half')E.forEach(x=>{eye(x,0,6);g.clearRect(x-60,150,120,72);ln(13,D,x-46,222,x+46,222)});if(ey=='star')E.forEach(x=>{eye(x);g.fillStyle='#fff';g.beginPath();g.ellipse(x+10,204,18,23,0,0,7);g.fill();g.beginPath();g.arc(x-14,258,11,0,7);g.fill()});if(ey=='tear')E.forEach(x=>{eye(x,0,6);g.fillStyle='#8fd4ff';g.beginPath();g.ellipse(x+(x<256?-12:12),312,13,24,0,0,7);g.fill()});if(ey=='x')E.forEach(x=>{ln(14,D,x-30,205,x+30,262);ln(14,D,x+30,205,x-30,262)});if(ey=='shut')E.forEach(x=>ln(13,D,x-38,238,x,256,x+38,238));if(ey=='happy')E.forEach(x=>ln(15,D,x-38,250,x,196,x+38,250));
 if(ey=='wide')E.forEach(x=>{g.fillStyle='#fff';g.beginPath();g.ellipse(x,228,55,64,0,0,7);g.fill();ln(5,D,x,228,x,228);g.strokeStyle=D;g.lineWidth=8;g.beginPath();g.ellipse(x,228,55,64,0,0,7);g.stroke();g.fillStyle=ic;g.beginPath();g.arc(x,230,25,0,7);g.fill();g.fillStyle=D;g.beginPath();g.arc(x,230,14,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+9,220,7,0,7);g.fill()});
 if(ey=='glow')E.forEach(x=>{const G=g.createRadialGradient(x,232,6,x,232,74);G.addColorStop(0,'#fffbe0');G.addColorStop(.35,'#ffd84a');G.addColorStop(.6,'rgba(255,120,20,.55)');G.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=G;g.fillRect(x-80,150,160,165);g.fillStyle='#200';g.beginPath();g.ellipse(x,232,7,34,0,0,7);g.fill()});
 const hc=o.brow||D;const B={neu:[[118,150,196,146],[316,146,394,150]],wor:[[112,166,196,132],[316,132,400,166]],ang:[[112,132,204,168],[308,168,400,132]],up:[[112,124,156,108,200,124],[312,124,356,108,400,124]],one:[[112,150,196,154],[312,118,356,100,400,120]]}[br];if(B)B.forEach(p=>ln(18,hc,...p));
 if(ey=='worry'||br=='wor'&&mo=='o'){}
 g.fillStyle='rgba(255,90,90,.16)';[92,420].forEach(x=>{g.beginPath();g.ellipse(x,322,42,25,0,0,7);g.fill()});
 const mth=(rx,ry,y=362)=>{g.fillStyle='#5a1224';g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.save();g.clip();g.fillStyle='#e8677c';g.beginPath();g.ellipse(256,y+ry*.85,rx*.8,ry*.55,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(256-rx,y-ry,rx*2,ry*.42);g.restore()};
 if(mo=='flat')ln(13,D,218,358,294,358);if(mo=='smile')ln(13,D,206,346,256,390,306,346);if(mo=='sly')ln(13,D,206,362,262,378,310,340);if(mo=='frown')ln(13,D,212,376,256,340,300,376);if(mo=='t1')mth(38,24);if(mo=='t2')mth(26,14);if(mo=='t3')mth(30,34);if(mo=='o')mth(27,38,368);if(mo=='grin'){g.fillStyle='#5a1224';g.beginPath();g.moveTo(182,330);g.quadraticCurveTo(256,348,330,330);g.quadraticCurveTo(322,418,256,418);g.quadraticCurveTo(190,418,182,330);g.fill();g.save();g.clip();g.fillStyle='#fff';g.fillRect(180,328,160,30);g.restore()}
 if(/^teeth/.test(mo)){const k=+mo.slice(5)/10,w=70+130*k,h=18+46*k,y=352;g.beginPath();g.moveTo(256-w,y-26*k);g.quadraticCurveTo(256,y+34,256+w,y-26*k);g.quadraticCurveTo(256+w*.7,y+h*2.1,256,y+h*2.1);g.quadraticCurveTo(256-w*.7,y+h*2.1,256-w,y-26*k);g.fillStyle='#2a0610';g.fill();g.lineWidth=9;g.strokeStyle=D;g.stroke();g.save();g.clip();const n=9+floor(k*13),q=2*w/n;for(let i=0;i<n;i++){const X=256-w+i*q,yy=y-26*k*(((X+q/2-256)/w)**2)+15*(1-((X+q/2-256)/w)**2);g.fillStyle='#fdf8e6';g.beginPath();g.moveTo(X+1,yy-30);g.lineTo(X+q-1,yy-30);g.lineTo(X+q-2,yy+h*.62);g.lineTo(X+q/2,yy+h*1.02);g.lineTo(X+2,yy+h*.62);g.fill();g.beginPath();g.moveTo(X+1-q/2,yy+h*2.6);g.lineTo(X+q/2-1,yy+h*2.6);g.lineTo(X+q/2-2,yy+h*1.42);g.lineTo(X,yy+h*1.06);g.lineTo(X+2-q/2,yy+h*1.42);g.fill()}g.restore()}
 if(o.stub){g.fillStyle='rgba(40,25,20,.22)';g.beginPath();g.roundRect(120,318,272,150,60);g.fill()}}
