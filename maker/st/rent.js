export const meta={title:"In this town, the monster under your bed pays rent",who:{},nar:[1.14,1.1],hl:"MONSTER RENT SOCKS JOB NIGHTS FOUR HUNDRED DOLLARS WINDOW TWO EYES NINE ARMS CURTAIN NEVER LEFT GUARDING",tail:.6,music:[[0,'comedy'],[4,'scary'],[7,'heart']]};
export const L=[
['N',"In this town, the monster under your bed has to pay rent."],
['N',"My sister's pays in socks. {.1} They're our socks.",.15],
['N',"My friend's monster got a job. {.1} He works nights.",.15],
['N',"Mine never paid. {.1} He owed me four hundred dollars. So I kicked him out.",.25],
['N',"That night, something tapped on my window. {.2} I said, go away. You still owe me."],
['N',"But my monster has two eyes. {.25} This one had nine.",.4],
['N',"And then, from under my bed, two big arms came out. And they closed the curtain.",.4],
['N',"He never left.",.35],
['N',"He wasn't hiding under there. {.15} He was guarding me.",.4],
['N',"He still doesn't pay rent. {.15} Now, I pay him. {.1} In socks.",.8]];
export const sfx=[[0,4,'boing',.4],[0,-1,'cash',.6,0],[1,4,'pop',.5],[1,-1,'fail',.35,.05],[2,5,'ding',.4],[2,-1,'cash',.35,0],[3,2,'fail',.4],[3,7,'uncoin',.6],[3,11,'thud',.6],[3,-1,'door',.6,.05],[4,3,'knock',.7],[4,6,'knock',.5],[4,14,'tick',.4],[5,5,'heart',.7],[5,8,'boom',.8,.1],[5,9,'boom',.7,.1],[6,7,'grow',.7],[6,10,'whoosh',.6],[6,15,'thud',.8],[7,2,'sparkle',.6],[8,7,'heart',.6],[8,-1,'sparkle',.5],[9,3,'pop',.4],[9,-1,'cash',.6,.02]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,exp,abs,reach}=X;
const N={fl:[.8,4.2,3.4,0xffc890,17]};
const mon=(t,x,y,z,o={})=>{const g=put('mon',x,y,z,{ry:o.ry||0,k:o.k||1,rz:(o.rz||0)+.02*sin(t*2)});g.ar[0].rotation.set(-(o.l||0),0,-(o.lo??.15));g.ar[1].rotation.set(-(o.r||0),0,o.ro??.15);return g};
const sock=(x,y,z,c,r=0,s=1)=>{X.pt(x,y,z,s,c,r,.3,.55,.22);X.pt(x+.14*cos(r)*s,y-.24*s,z+.04,s,c,r,.5,.24,.22);X.pt(x,y+.24*s,z+.01,s,'#ffffff',r,.32,.12,.24)};
const SC=['#ff5c6a','#3f9ff0','#ffc42e','#4fc96a','#a86af0'];
const win=(t,n)=>{for(let i=0;i<n;i++){const x=2.9+[-.3,-.72,.62,.3,.34,-.75,.76,-.05,.1][i],y=4+[.1,.5,.45,-.05,-.55,-.2,-.15,.85,-1.0][i],b=(t*1.1+i*.37)%2.6<.1?.1:1;X.orb(x,y,-5.62,.38,.46*b,'#ffe04a');X.orb(x+.03*sin(t*2),y,-5.57,.17,.3*b,'#1a0a20')}};
const cur=k=>{[-1,1].forEach(s=>{for(let i=0;i<4;i++)X.pt(2.9+s*(mix(1.9,.72,k)+(i-1.5)*mix(.13,.36,k)),3.85,-5.45+.05*(i%2),1,i%2?'#d8433a':'#b8332c',0,mix(.14,.38,k),3.3,.1)});X.pt(2.9,5.6,-5.4,1,'#7a4a24',0,4.3,.12,.12)};
return[
[[0,0],{s:'bed',e:'inN',...N,fn:(u,t)=>{place('kid',[-1.6,-2.2,'sit','smug',{y:1.5,nohat:1,yaw:.5,bf:1.3}],u,t);mon(t,1.25,0,-.4,{ry:-.4,k:.85,r:1.2+.1*sin(t*3)});cur(0);if(t>wt(0,10)-.1)FX.bills(t,0,0,0,24,7);big('RENT DAY',300,150,'gold',{k:back(cl(u/.18))})},cam:['fs',[.1,.2,-.6],{d:10,ly:2.1}]}],
[[0,8],{s:'bed',e:'inN',...N,fn:(u,t)=>{mon(t,.4,0,.4,{r:1.5,l:.3});put('bill',1.35,1.75,2.4,{k:1.1,rz:.12*sin(t*6)});cur(0)},cam:['fs',[.5,.4,.4],{d:7.6,ly:1.9}]}],
[[1,0],{s:'bed',fn:(u,t)=>{mon(t,1.3,0,-.4,{ry:-.35,l:1.2,r:1.2,k:.85});place('maya',[-.9,1.0,'stand','star',{k:.85,yaw:.3}],u,t);for(let r=0;r<2;r++)for(let i=0;i<5-r;i++)sock(-.35+i*.48+r*.24,.4+r*.62,2.4-r*.25,SC[(i+r*2)%5],.12*sin(i*3+r),.95)},cam:['fs',[.2,.1,.8],{d:8.8,ly:1.9}]}],
[[1,5],{s:'bed',fn:(u,t)=>{place('maya',[-.8,1.0,'stand','neu|half|flat',{k:.9}],u,t);place('kid',[1.0,1.0,'stand','down'],u,t);tag([.7,4.1,1],'0 SOCKS','red',{pop:t-wt(1,7)+.1,z:90})},cam:['fs',[.1,.1,1],{d:7.8,ly:1.85}]}],
[[2,0],{s:'shop',e:'inN',fn:(u,t)=>{mon(t,0,1.0,-2.2,{r:2.6+.2*sin(t*9),ro:.3});place('leo',[-1.5,1.6,'proud','happy',{yaw:.4}],u,t);tag([0,5.5,-2],'EMPLOYEE','gold',{pop:t-wt(2,5)+.1,z:96})},cam:['fs',[-.1,.4,-.6],{d:10,ly:2.2}],fl:[1.5,4.5,2,0xffd0a0,24]}],
[[3,0],{s:'bed',fn:(u,t)=>{mon(t,1.2,0,-.3,{ry:-.35,k:.88,l:.9,r:.9,lo:.9,ro:.9});place('kid',[-1.0,.9,'proud','ang|open|frown',{yaw:.55}],u,t);if(t>wt(3,6)-.05)big('-$400',300,180,'red',{k:back(cl((t-wt(3,6)+.05)/.18))})},cam:['fs',[.2,.1,.5],{d:9,ly:2}]}],
[[3,9],{s:'yard',e:'sunset',fn:(u,t)=>{mon(t,1.1,0,1.2,{ry:.3,k:.82,l:.2,r:.2,rz:.05});put('case',2.15,0,2.9,{k:.8});place('kid',[-1.35,1.6,'point','ang|open|flat',{yaw:.9}],u,t)},cam:['fs',[.4,.1,1.6],{d:9.4,ly:1.9}]}],
[[4,0],{s:'bed',e:'inN',...N,fn:(u,t)=>{place('kid',[-1.6,-3.6,'sit',t>wt(4,3)?'neu|sideR|flat':'sleep',{y:1.45,nohat:1,hy:t>wt(4,3)?.6:0}],u,t);cur(0);const k=(t-wt(4,3))%.8;if(t>wt(4,3))X.pt(2.9,3.6,-5.6,1,'#0d0a1e',.3+.25*(k<.15),.24,1.5,.06)},cam:['fs',[.5,.9,-3.4],{d:9.4,ly:1.9}]}],
[[4,7],{s:'bed',e:'inN',...N,fn:(u,t)=>{place('kid',[-1.6,-3.6,'sit','ang|half|flat',{y:1.45,nohat:1,yaw:.4}],u,t);if(t>wt(4,11)-.05)tag([-1.5,5.1,-3.4],'STILL -$400','red',{pop:t-wt(4,11)+.05,z:88})},cam:['ms','kid',{d:7.4}]}],
[[5,0],{s:'bed',e:'inN',...N,fn:(u,t)=>{mon(t,0,0,.6,{l:.2,r:.2});tag([0,4.6,.8],'2 EYES','green',{pop:t-wt(5,4)+.05,z:110})},cam:['fs',[0,.3,.6],{d:7.8,ly:2.0}]}],
[[5,6,-.05],{s:'bed',e:'inN',...N,fn:(u,t)=>{cur(0);win(t,Math.min(9,2+Math.floor(Math.max(0,u-.15)*9)))},cam:(()=>({p:[2.4,3.7,-.6],l:[2.9,3.9,-5.8],f:32}))(),sh:.03}],
[[6,0],{s:'bed',e:'inN',...N,fn:(u,t)=>{place('kid',[-1.6,-3.6,'sit','wor|wide|o',{y:1.45,nohat:1,yaw:.5}],u,t)},cam:['cu','kid',{d:5.2}]}],
[[6,6,-.05],{s:'bed',e:'inN',...N,fn:(u,t)=>{const k=S(u,0,1.1),c=S(t,wt(6,12)-.1,wt(6,15)+.15);win(t,9);cur(c);const ox=mix(1.9,.8,c);reach('armA',[.05,.35,-1.6],[mix(.3,2.9-ox,k),mix(.5,3.5,k),mix(-1.2,-4.95,k)]);reach('armB',[.05,.35,-.6],[mix(.8,2.9+ox,k),mix(.4,3.3,k),mix(-.2,-4.9,k)]);place('kid',[-1.6,-3.6,'sit','wor|wide|o',{y:1.45,nohat:1,yaw:.8}],u,t)},cam:{p:[1.6,3.4,7.2],l:[.9,2.5,-4],f:44}}],
[[7,0],{s:'bed',e:'inN',...N,fn:(u,t)=>{place('kid',[-1.6,-3.6,'sit','wor|tear|smile',{y:1.45,nohat:1,yaw:.2}],u,t)},cam:['cu','kid',{d:5,push:.14}]}],
[[8,0],{s:'bed',e:'inN',...N,fn:(u,t)=>{cur(1);place('kid',[-1.6,-3.6,'sit','sleep',{y:1.45,nohat:1,hz:.15}],u,t);mon(t,1.35,0,-.9,{ry:.1,k:.85,lo:.35,ro:.35})},cam:['fs',[.1,.3,-1.6],{d:10,ly:2.1,push:.1}],fx:['hearts',0,0,3.6,-1.6]}],
[[9,0],{s:'bed',fn:(u,t)=>{cur(0);place('kid',[-1.0,1.0,'hug','joy',{yaw:.6}],u,t);mon(t,1.2,0,-.1,{ry:-.4,k:.88,l:1.1,r:1.1,lo:-.2,ro:-.2});if(t>wt(9,9)-.05){for(let i=0;i<5;i++)sock(.1+i*.32,1.35+.16*sin(i*2+t*5),2.3,SC[i],.3*sin(i+t*4),1.1);tag([.9,4.5,.3],'PAID','green',{pop:t-wt(9,9)+.05,z:120})}},cam:['fs',[.2,.1,.8],{d:8.8,ly:1.95}]}]
]};
