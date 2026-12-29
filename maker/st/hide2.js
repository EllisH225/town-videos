import * as old from './hide.js';import {extend} from './_x.js';import {cop,car} from './_h.js';
const E=extend(old,[0,{id:'a',l:['N',"The rule is simple. {.1} If you get found, you forget you ever played.",.2]},1,2,3,{id:'b',l:['N',"There's a man in the cake shop window. {.1} He's been a cake since Tuesday.",.2]},{id:'c',l:['N',"And every night at nine, you hear somebody counting.",.35]},4,{id:'d',l:['N',"Not the police. {.12} Not the mayor. {.12} Not even Grandma.",.15]},{id:'d1',l:['N',"And Grandma always knows.",.3]},5,{id:'e',l:['N',"My little sister found one clue. {.15} The seeker always stops at ninety seven.",.35]},6,{id:'f',l:['N',"The jacket still fits. {.12} I've had it since I was ten.",.3]},{id:'f2',l:['N',"I've been ten for a very long time.",.45]},7,8,{id:'g',l:['N',"And then I remembered. {.25} The tree. {.25} The wall. {.25} My hands over my eyes.",.6]},9,10]);
const x=E.ix,m=E.map;
export const meta={title:"In this town, one game of hide and seek never ended",who:{},nar:[1.1,1.06],hl:old.meta.hl+" FOUND FORGET CAKE TUESDAY COUNTING POLICE MAYOR GRANDMA SEVEN TEN LONG REMEMBERED TREE WALL EYES",tail:.7,music:[[0,'comedy'],[x.c,'scary'],[m[7],'none']]};
export const L=E.L;
export const sfx=[...E.sfx,[x.a,7,'pop',.5],[x.a,9,'down',.5],[x.b,5,'boing',.3],[x.b,11,'ding',.4],[x.c,4,'tick',.6],[x.c,6,'tick',.6],[x.c,8,'tick',.6],[x.d,2,'siren',.25],[x.d,5,'fail',.3],[x.d,8,'boom',.4],[x.e,5,'sparkle',.4],[x.e,11,'boom',.7],[x.f,2,'sparkle',.3],[x.f2,2,'heart',.7],[x.f2,7,'heart',.8],[x.g,3,'boom',.4],[x.g,5,'boom',.6],[x.g,7,'boom',.7],[x.g,9,'boom',.9]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,abs,noteT}=X;
const eyes=(cx,y,z,t,look=0)=>{const b=(t*.9%2)<.12?.1:1;[-.17,.17].forEach(d=>{X.orb(cx+d,y,z,.28,.34*b,'#ffffff');X.orb(cx+d+look*.07,y-.02,z+.06,.14,.2*b,'#1a1228')})};
const tree=(cx,z)=>{X.pt(cx,2.2,z,1,'#6b4226',0,1.1,4.6,1.0);put('bush',cx,3.9,z+.3,{k:1.15})};
const NF={fl:[1.5,4.5,5,0xb8c8ff,20]};
return[...E.shots(X).filter(([q])=>q[0]!=m[6]),
[[m[6],0],{s:'bed',e:'inN',fl:[1.2,3.4,3.2,0xffc890,14],fn:(u,t)=>{const k=back(cl((t-wt(m[6],4)+.05)/.25));place('kid',[0,.8,k>0?'hold':'stand','neu|down|flat',{hx:.14}],u,t);if(k>0)X.pt(.3,mix(1.5,2.15,k),2.3,1,'#fffbe8',.16,.62,.44,.03)},cam:['fs',[0,.1,.9],{d:7.4,ly:1.9}]}],
[[x.a,0],{s:'yard',fn:(u,t)=>{put('bush',.8,0,1.2,{k:.95});place('leo',[.8,.6,'stand','side',{y:-.2}],u,t);place('f2',[-1.2,1.6,'point','joy',{yaw:.8}],u,t);tag([-1.1,5,1.5],'FOUND YOU!','gold',{pop:u-.35,z:100})},cam:['fs',[0,.1,1.2],{d:8.8,ly:1.95}]}],
[[x.a,7],{s:'yard',flash:1,fn:(u,t)=>{place('leo',[0,1.3,'shrug','wor|side|flat',{hz:.1*sin(t*3)}],u,t);tag([0,5.0,1.2],'?','white',{pop:u-.1,z:200})},cam:['ms','leo',{d:7.4}]}],
[[x.b,0],{s:'shop',fn:(u,t)=>{place('bro',[0,.8,'stand','neu|side|flat',{ao:-.1,bo:-.1,nohat:1}],u,t);put('cake',0,3.25,.8,{k:.95});tag([0,2.35,2.4],'$2 A SLICE','red',{pop:t-wt(x.b,6),z:100})},cam:['fs',[0,.3,.8],{d:8.6,ly:2.15}]}],
[[x.b,8],{s:'shop',fn:(u,t)=>{place('bro',[.95,.6,'stand','wor|side|flat',{ao:-.1,bo:-.1,nohat:1,yaw:-.3}],u,t);put('cake',.95,3.25,.6,{k:.9});place('maya',[-1.1,1.5,'hold','star',{yaw:.75,k:.9}],u,t);tag([-1.1,4.5,1.5],'YUM','gold',{pop:t-wt(x.b,11),z:110})},cam:['fs',[0,.2,1],{d:8.6,ly:2.1}]}],
[[x.c,0],{s:'road',e:'night',...NF,fn:(u,t)=>{put('bush',0,0,1.6,{k:1.05});eyes(0,1.0,3.3,t,sin(t*2.2))},cam:['fs',[0,-.1,1.6],{d:7.6,ly:1.7}]}],
[[x.c,5],{s:'road',e:'dread',fn:(u,t)=>{['ONE…','TWO…','THREE…'].forEach((s,i)=>tag([[-1.3,1.2,-.6][i],[4.9,3.6,2.3][i],-1],s,'white',{pop:u-i*.45,z:120-i*18}));place('dad2',[.4,-14,'cry','glow',{yaw:PI}],u,t)},cam:{p:[.3,2.4,7.2],l:[0,2.6,-6],f:42},sh:.02}],
[[x.d,0],{s:'road',e:'sunset',fn:(u,t)=>{place('f7',[-.8,1.9,'shrug','wor|open|flat'],u,t);car(put,t,1.9,-.6,.35)},cam:['fs',[.2,.1,1.5],{d:8.6,ly:1.95}],post:cop(.3)}],
[[x.d,3,-.04],{s:'office',fn:(u,t)=>{place('mayor',[0,-3.6,'shrug','up|side|flat',{y:.7}],u,t)},cam:['ms','mayor',{d:7.2}]}],
[[x.d,6,-.04],{s:'yard',e:'sunset',fn:(u,t)=>{place('gran',[0,1.4,'stand','one|half|flat'],u,t)},cam:['cu','gran',{d:5.4,push:.16}]}],
[[x.d1,0],{s:'yard',e:'sunset',fn:(u,t)=>{place('gran',[0,1.4,'stand','up|side|flat',{yaw:.35,hy:.35*S(u,.2,.7)}],u,t);place('kid',[-1.7,2.0,'look','neu|half|flat',{yaw:.7,k:.9}],u,t)},cam:['fs',[-.3,.1,1.5],{d:8,ly:1.95}]}],
[[x.e,0],{s:'yard',e:'sunset',fn:(u,t)=>{place('maya',[0,1.4,'hold','neu|half|o',{hx:.1}],u,t);put('note',0,1.0,2.4,{k:.4,rx:-.15});noteT(PR.note,'97?');tag([0,4.8,1.4],'CLUE #1','gold',{pop:t-wt(x.e,4),z:104})},cam:['ms','maya',{d:7.4}]}],
[[x.e,6],{s:'road',e:'dread',fl:[0,5,-5,0x8890ff,8],fn:(u,t)=>{const n=Math.min(97,91+Math.floor(u*5));place('kid',[0,-10,'cry','neu|shut|flat',{yaw:PI,nohat:1}],u,t);big(String(n),400,440,n==97?'red':'white',{k:n==97?back(cl((u-1.2)/.2)):1})},cam:['fs',[0,.4,-6],{d:11,ly:2.4,push:.15}]}],
[[x.f,0],{s:'bed',e:'inN',fl:[1.2,3.4,3.2,0xffc890,14],fn:(u,t)=>{place('kid',[0,.8,'proud','neu|down|smile',{hx:.12}],u,t);tag([0,5.0,.8],'STILL FITS','green',{pop:t-wt(x.f,3),z:104})},cam:['fs',[0,.1,.8],{d:7.8,ly:1.95}]}],
[[x.f,4],{s:'bed',e:'inN',fl:[1,3.6,3.6,0xffc890,14],fn:(u,t)=>{put('note',0,2.5,1.4,{k:.6});noteT(PR.note,'AGE 10\n1987','#f0dfae','#3a2a1c','AGE 10\n1987')},cam:{p:[.08,2.45,5.8],l:[0,2.2,1.4],f:34}}],
[[x.f2,0],{s:'bed',e:'inN',fl:[1.2,3.4,3.2,0xffc890,13],fn:(u,t)=>{place('kid',[0,.8,'stand',t>wt(x.f2,5)?'neu|wide|flat':'neu|side|flat'],u,t)},cam:['cu','kid',{d:5.6,push:.2}]}],
[[x.g,0],{s:'bed',e:'inN',fl:[1.2,3.4,3.2,0xffc890,12],fn:(u,t)=>{place('kid',[0,.8,'stand','wor|wide|o'],u,t)},cam:['cu','kid',{d:4.9,push:.1}]}],
[[x.g,4,-.12],{s:'yard',e:'sunset',flash:1,fn:(u,t)=>{tree(0,-1.4);place('kid',[0,.6,'stand','neu|half|flat',{yaw:PI}],u,t)},cam:['fs',[0,.5,0],{d:9.4,ly:2.4}]}],
[[x.g,6,-.12],{s:'yard',e:'sunset',flash:1,fn:(u,t)=>{X.pt(0,2.6,-.4,1,'#a8604a',0,9,5.4,.5);for(let r=0;r<7;r++)for(let i=0;i<7;i++)X.pt((i-3)*1.25+(r%2)*.6,.4+r*.72,-.13,1,'#b86c54',0,1.14,.6,.06);place('kid',[0,.9,'cry','neu|shut|flat',{yaw:PI}],u,t)},cam:['fs',[0,.2,.4],{d:7.8,ly:2.1}]}],
[[x.g,8,-.12],{s:'yard',e:'sunset',flash:1,fn:(u,t)=>{place('kid',[0,1.2,'cry','neu|shut|flat',{hx:.12}],u,t)},cam:['cu','kid',{d:5.6,push:.2}]}]
]};
