import {cop,car} from './_h.js';
export const meta={title:"In this town, dad jokes are illegal",who:{},nar:[1.14,1.1],hl:"DAD JOKES ILLEGAL FINE BARBECUE JAIL FOUR YEARS HUNGRY DANGEROUS ELEVEN NEXT YEAR SIX MONTHS PROS CONS",tail:.6,music:[[0,'comedy'],[4,'scary'],[6,'none'],[8,'comedy'],[10,'none']]};
export const L=[
['N',"In this town, dad jokes are illegal."],
['N',"One joke, that's a fine. Two, they take your barbecue. {.1} Three. {.15} Jail.",.15],
['N',"My dad's been clean for four years. {.1} But I can see it hurts.",.1],
['N',"Last week I said, Dad, I'm hungry. {.3} He had to leave the room.",.2],
['N',"Then came New Year's Eve. {.1} The most dangerous night of the year."],
['N',"Eleven fifty nine. We're leaving the party. And Dad stops at the door.",.25],
['K',"Dad, don't.",.4],
['D',"See you... {.35} next year.",.45],
['N',"They gave him six months."],
['N',"I visited him today. I asked him what prison's like.",.25],
['D',"It has its pros. {.4} And its cons.",.35],
['N',"Another six months.",.7]];
export const sfx=[[0,3,'boom',.4],[0,6,'siren',0.28,-.1],[1,4,'cash',.6],[1,9,'whoosh',.6],[1,11,'crash',0.45,-.05],[2,3,'ding',.4],[2,12,'heart',.5],[3,6,'alarm',.35,.1],[3,9,'runs',.7],[3,-1,'door',.6],[4,4,'cheer',.4],[4,7,'siren',0.25],[5,0,'tick',.7],[5,1,'tick',.7],[5,2,'tick',.7],[5,9,'steps',.5],[5,-1,'heart',.7,0],[6,0,'heart',.7],[7,1,'heart',.8,.15],[7,-1,'siren',0.50,.05],[7,-1,'crash',0.30,.1],[8,3,'crash',0.35],[9,3,'door',.4],[10,3,'tick',.5,.3],[10,-1,'siren',0.45,.05],[11,0,'crash',0.40,-.05],[11,-1,'fail',.6,.1]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,exp,abs,noteT,jbars}=X;
const mo=(i,a,b,r)=>(u,t)=>t<le(i)?((t*9|0)%2?a:b):r;
const sweat=(t,x,y,z)=>{for(let i=0;i<7;i++){const q=(t*1.3+rnd(i))%1;X.pt(x+(rnd(i+2)-.5)*1.5,y-q*1.1,z,.11*(1-q*.5),'#9fdcff',.78)}};
return[
[[0,0],{s:'road',fn:(u,t)=>{place('dad2',[-.5,2.2,'point','laugh',{hz:.1*sin(t*10)}],u,t);place('f4',[1.5,1.7,'stand','neu|half|flat',{yaw:-.6}],u,t);tag([-.3,4.7,2.2],'"HI HUNGRY, I\'M DAD"','white',{pop:u-.1,z:64,bg:'#3a6fc0'})},cam:['fs',[.3,0,2],{d:8.2,ly:2}]}],
[[0,5],{s:'road',fn:(u,t)=>{place('dad2',[-.4,2.2,'panic','shock',{af:2.8,bf:2.8}],u,t);car(put,t,1.8,-1,.25);big('ILLEGAL',330,220,'red',{k:back(cl((t-wt(0,6)+.08)/.16))})},cam:['fs',[.2,.1,2],{d:8.2,ly:1.9}],post:cop(.42),sh:.03}],
[[1,0],{s:'yard',fn:(u,t)=>{place('dad2',[0,1.6,'hold','neu|half|flat'],u,t);put('note',0,1.55,2.85,{k:.5,rx:-.2});noteT(PR.note,'FINE\n$50','#fffbe8','#e0304a');tag('dad2','1 JOKE','white',{pop:u-.05,z:110})},cam:['ms','dad2',{d:7}]}],
[[1,5],{s:'yard',fn:(u,t)=>{const k=S(t,wt(1,8)-.1,wt(1,9)+.3);put('grill',.9+k*5,k*.4,2.2,{rz:-.15*sin(k*PI)});place('dad2',[-.9,1.6,k>.1?'panic':'stand',k>.1?'wor|tear|o':'worry',{yaw:.4}],u,t);tag('dad2','2 JOKES','gold',{pop:u-.05,z:110})},cam:['fs',[.1,0,2],{d:8.4,ly:1.9}]}],
[[1,10,-.06],{s:'jail',fn:(u,t)=>{place('dad2',[0,-.4,'stand','neu|half|flat'],u,t);jbars(7*(1-S(t,wt(1,11)-.16,wt(1,11))),1.9);tag([0,5.4,0],'3 JOKES','red',{pop:u-.02,z:120})},cam:['fs',[0,.1,0],{d:8.8,ly:2}],sh:.05,post:cop(.25)}],
[[2,0],{s:'yard',fn:(u,t)=>{place('dad',[-.6,1.6,'proud','happy'],u,t);place('kid',[1.2,1.9,'stand','happy',{k:.85,yaw:-.3}],u,t);tag('dad','4 YEARS CLEAN','green',{pop:t-wt(2,3),z:84})},cam:['fs',[.2,0,1.7],{d:8.2,ly:1.95}]}],
[[2,7],{s:'home',fn:(u,t)=>{place('dad',[0,.8,'stand','wor|shut|flat',{hz:.03*sin(t*45)}],u,t);sweat(t,0,3.7,1.9)},cam:['cu','dad',{d:5,push:.16}]}],
[[3,0],{s:'home',fn:(u,t)=>{place('kid',[-.9,1.3,'shrug','wor|open|o',{k:.9,yaw:.5}],u,t);place('dad',[.95,.8,'stand',t>wt(3,6)?'neu|wide|flat':'happy',{yaw:-.5}],u,t)},cam:['fs',[0,0,1],{d:8,ly:1.95}]}],
[[3,6,.12],{s:'home',fn:(u,t)=>{place('dad',[0,.8,'stand','ang|wide|teeth6',{hz:.05*sin(t*50),hy:.05*sin(t*39)}],u,t);sweat(t*1.4,0,3.8,1.9);tag([0,4.35,1],'"HI HUNGRY…"','red',{pop:u,z:92+4*sin(t*30)})},cam:['cu','dad',{d:5,push:.3}],sh:.04}],
[[3,7],{s:'home',fn:(u,t)=>{place('dad',[mix(0,3.4,cl(u/1.1)),mix(1,-4.4,cl(u/1.1)),'run','ang|wide|teeth6',{yaw:PI-.55}],u,t);place('kid',[-1.4,1.3,'stand','side',{k:.9,yaw:.7}],u,t)},cam:['fs',[.2,0,0],{d:9.6,ly:2}]}],
[[4,0],{s:'plaza',nofount:1,e:'night',fn:(u,t)=>{crowd(8,0,.2,8.4,'cheer','joy',{dz:2.4},t,u);FX.confetti(t,0,1,0,90,13);big('NEW YEAR\'S EVE',320,110,'gold')},cam:['ws',[0,0,.4],{d:11.8,h:.7,ly:2.6,f:46}],fl:[0,6,6,0xffc070,40]}],
[[4,5],{s:'road',e:'night',fn:(u,t)=>{car(put,t,-1.7,.2,.3);[['dad2',.1],['f5',1.3],['f3',2.5]].forEach(([n,x],i)=>place(n,[x,2-i*.3,'cheer','worry',{af:2.8,bf:2.8,dy:0}],u,t));tag([1.3,4.6,2],'DADS: 3','red',{pop:u-.4,z:92})},cam:['fs',[.5,.1,1.5],{d:9.4,ly:2}],post:cop(.42),fl:[0,5,6,0xb8c8ff,20]}],
[[5,0],{s:'home',e:'inN',fn:(u,t)=>{crowd(4,0,-3.2,6.4,'dance','joy',{dz:.8},t,u);place('dad',[-.6,1.2,'stand','happy'],u,t);place('kid',[1.0,1.4,'stand','happy',{k:.9}],u,t);FX.confetti(t,0,-1,0,40,9);big('11:59',310,220,'red')},cam:['fs',[.1,.1,.6],{d:9,ly:2.0}],fl:[1.5,4,4,0xffd0a0,20]}],
[[5,7],{s:'home',e:'inN',fn:(u,t)=>{const k=S(t,wt(5,9)-.05,wt(5,9)+.35),z=mix(-2.2,-3.6,cl(u/.7));place('dad',[3.3,z,u<.7?'walk':'stand',k>.5?'one|side|sly':'neu',{yaw:mix(PI,PI*2-.45,S(t,wt(5,11)-.1,wt(5,12)+.2))}],u,t);place('kid',[1.4,-2.2,'stand','worry',{k:.9,yaw:2.2}],u,t)},cam:{p:[1.2,2.7,6.2],l:[2.7,2.1,-3.6],f:40},fl:[1.5,4,2,0xffd0a0,18]}],
[[6,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[0,.9,'stand',mo(6,'wor|wide|t2','wor|wide|o','wor|wide|flat')],u,t)},cam:['cu','kid',{d:4.9,push:.16}],fl:[1.5,4,4,0xffd0a0,16]}],
[[7,0],{s:'home',e:'inN',fn:(u,t)=>{const a=t<wt(7,1)+.3,b=t>=wt(7,2)-.05;place('dad',[0,.8,'stand',a?((t*9|0)%2?'one|side|t2':'one|side|sly'):b&&t<le(7)?((t*9|0)%2?'up|happy|t3':'up|happy|grin'):b?'laugh':'one|side|sly',{hz:b?.08*sin(t*12):0}],u,t);if(!a&&!b)sweat(t,0,3.8,1.9)},cam:['cu','dad',{d:u=>5.2,push:.26}],fl:[1.5,4,4,0xffd0a0,16],post:(O,u,t)=>{if(t>le(7)-.05)cop(.55)(O,u,t)}}],
[[7,3,.42],{s:'home',e:'inN',sh:.05,fn:(u,t)=>{crowd(4,0,-3,6.4,'stand','shock',{dz:.8},t,u);place('kid',[1.5,1.2,'cry','sad',{k:.9}],u,t);place('dad',[-.4,1.2,'cheer','laugh'],u,t)},cam:['fs',[.2,.1,.6],{d:8.8,ly:2}],fl:[1.5,4,4,0xffd0a0,16],post:cop(.55)}],
[[8,0],{s:'jail',fn:(u,t)=>{place('dad',[0,-.5,'proud','proud',{suit:1}],u,t);jbars(7*(1-S(t,wt(8,3)-.16,wt(8,3))),1.9);tag([0,5.4,0],'6 MONTHS','red',{pop:t-wt(8,3),z:120})},cam:['fs',[0,.1,0],{d:8.8,ly:2}],sh:.03}],
[[9,0],{s:'jail',fn:(u,t)=>{place('dad',[-.4,-1.2,'sit','happy',{suit:1,y:.9}],u,t);put('bars',0,0,1.2);place('kid',[1.0,3.1,'stand','neu',{k:.95,yaw:PI+.3}],u,t)},cam:{p:[1.4,2.9,9.2],l:[.1,2.0,0],f:42}}],
[[9,4],{s:'jail',fn:(u,t)=>{place('kid',[0,1.2,'talk','worry'],u,t)},cam:['ms','kid',{d:6.8}]}],
[[10,0],{s:'jail',fn:(u,t)=>{const b=t>=wt(10,4)-.05,a=t<wt(10,3)+.3;place('dad',[0,-.2,'stand',a?((t*9|0)%2?'neu|open|t2':'neu|open|smile'):b&&t<le(10)?((t*9|0)%2?'up|happy|t3':'up|happy|grin'):b?'laugh':'one|side|sly',{suit:1,hz:b?.08*sin(t*12):0}],u,t);jbars(0,1.0)},cam:['cu','dad',{d:5.8,push:.2}],post:(O,u,t)=>{if(t>le(10)-.02)cop(.55)(O,u,t)}}],
[[11,0],{s:'jail',fn:(u,t)=>{place('dad',[-.5,-.8,'cheer','laugh',{suit:1}],u,t);put('bars',0,0,1.2);place('kid',[1.3,2.4,'cry','sad',{k:.95,yaw:-.2}],u,t);big('+6 MONTHS',300,170,'red',{k:back(cl(u/.18))})},cam:['fs',[.3,.1,.8],{d:9,ly:2}]}]
]};
