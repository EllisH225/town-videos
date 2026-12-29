import {cop,car} from './_h.js';
export const meta={title:"In this town, your New Year's resolution is the law",who:{},nar:[1.16,1.12],hl:"RESOLUTION LAW JAIL GYM LUNCH COFFEE NINE MINUTES LYING EXCEPT ME ZERO EXERCISE PUSH UP TWENTY YEARS PIZZA",tail:.6,music:[[0,'comedy'],[6,'none',4],[8,'comedy'],[10,'none']]};
export const L=[
['N',"In this town, your New Year's resolution is the law. {.1} Break it, and you go to jail."],
['N',"My neighbor said he'd go to the gym every day. {.1} He lasted until lunch.",.15],
['N',"My teacher gave up coffee. {.1} Nine minutes.",.2],
['N',"The mayor said he'd stop lying. {.15} They arrested him halfway through the sentence.",.2],
['N',"By January third, everyone was in jail. {.1} Except me."],
['N',"I had the whole town to myself. Free pizza. No school. No bedtime.",.1],
['N',"They all asked me, what was your resolution?",.15],
['K',"Zero exercise.",.35],
['N',"Then, on January ninth, I fell over.",.2],
['N',"And I pushed myself back up.",.4],
['N',"That's a push up.",.35],
['N',"Twenty years.",.7]];
export const sfx=[[0,8,'boom',.6],[0,-1,'crash',0.30,-.15],[0,11,'siren',0.20],[1,8,'cheer',.3],[1,11,'siren',0.28],[1,-1,'crash',0.25,0],[2,4,'pop',.4],[2,5,'siren',0.28],[2,-1,'crash',0.25,0],[3,5,'ding',.4],[3,7,'siren',0.30],[3,-1,'crash',0.30,-.1],[4,6,'crash',0.25],[4,7,'sparkle',.5],[5,7,'pop',.5],[5,9,'pop',.5],[5,11,'pop',.5],[6,-1,'tick',.4,.1],[7,0,'boom',.4],[7,-1,'ding',.6,.02],[8,5,'thud',1,.05],[9,2,'grow',.4],[10,0,'scratch',.6,-.15],[10,-1,'siren',0.40,.05],[11,0,'crash',0.45,-.05],[11,-1,'fail',.6,.1]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,exp,abs,noteT,jbars}=X;
const slam=(u,z=1.9)=>jbars(7*(1-S(u,0,.16)),z);
return[
[[0,0],{s:'plaza',stage:1,sign:{stage:'LAW'},fn:(u,t)=>{place('mayor',[0,-5.6,'hold','ang|open|frown',{y:1.2}],u,t);put('note',0,2.95,-4.55,{k:.62,rx:-.12});noteT(PR.note,'MY\nRESOLUTION')},cam:['fs',[0,1.2,-5.4],{d:8.8,ly:2.1,h:.3,push:.1,a:0}]}],
[[0,10],{s:'jail',fn:(u,t)=>{place('f0',[0,-.6,'panic','shock'],u,t);slam(u-.35)},cam:['fs',[0,.1,0],{d:9.4,ly:1.9}],sh:.05,post:cop(.3)}],
[[1,0],{s:'yard',fn:(u,t)=>{place('bro',[0,1.5,'cheer','joy',{af:2.2,bf:2.2,ao:.9,bo:.9}],u,t);tag('bro','GYM: DAY 1','green',{pop:u-.3,z:110})},cam:['ms','bro',{d:7.4}]}],
[[1,10],{s:'road',fn:(u,t)=>{place('bro',[-.5,2.2,'hold','shock'],u,t);put('pizza',-.5,1.35,3.45,{k:.42,rx:.7});car(put,t,1.7,-1.2,.25);tag('bro','12:01 PM','white',{pop:u-.05,z:100})},cam:['fs',[.2,.1,2],{d:8.4,ly:1.9}],post:cop(.34)}],
[[2,0],{s:'class',sign:{class:' '},fn:(u,t)=>{big('NO COFFEE',290,130,'gold');place('teach',[0,-3.6,'hold','wor|wide|teeth5',{hz:.05*sin(t*40),hy:.04*sin(t*31)}],u,t);put('mug',.02*sin(t*44),1.6,-2.35,{k:1.1})},cam:['ms','teach',{d:6.6,push:.14}]}],
[[2,5,-.05],{s:'class',sign:{class:' '},fn:(u,t)=>{big('9 MINUTES',290,150,'red');place('teach',[0,-3.6,'hold','up|shut|smile',{hx:-.35,af:2.1,bf:2.1}],u,t);put('mug',0,2.35,-2.45,{k:1.2,rx:-.9})},cam:['ms','teach',{d:6.6}],post:cop(.4)}],
[[3,0],{s:'plaza',stage:1,sign:{stage:' '},fn:(u,t)=>{place('mayor',[0,-5.8,'talk',(t*9|0)%2?'one|side|t2':'one|side|sly',{y:1.2}],u,t);tag([0,4.95,-5.4],'"I WILL NEVER LI—"','white',{pop:t-wt(3,3),z:74,bg:'#6a3fc8'})},cam:['fs',[0,1.2,-5.6],{d:7.8,ly:1.7,h:.4}]}],
[[3,6],{s:'jail',fn:(u,t)=>{place('mayor',[0,-.6,'talk',(t*9|0)%2?'one|side|t2':'one|side|sly'],u,t);slam(u-.3)},cam:['fs',[0,.1,0],{d:9,ly:2.1}],sh:.04,post:cop(.3)}],
[[4,0],{s:'jail',fn:(u,t)=>{crowd(8,0,-1.2,7.4,'stand','wor|open|frown',{dz:2.6},t,u);place('teach',[-1.2,1.0,'stand','neu|half|flat'],u,t);place('mayor',[1.2,1.0,'stand','side'],u,t);put('bars',0,0,2.1)},cam:['ws',[0,0,0],{d:12,h:1.2,ly:2.2,f:46}]}],
[[4,7,-.04],{s:'road',fn:(u,t)=>{place('kid',[0,1.6,'proud','smug'],u,t)},cam:['cu','kid',{d:5.2}]}],
[[5,0],{s:'road',fn:(u,t)=>{place('kid',[0,1-u*.4,'dance','joy'],u,t)},cam:['fs',[0,0,1],{d:10,ly:2,h:1.4}]}],
[[5,7],{s:'shop',fn:(u,t)=>{put('pizza',0,1.45,1.9,{k:.5,rx:.95,ry:t});place('kid',[0,.2,'cheer','star'],u,t)},cam:['fs',[0,.2,.8],{d:7.2,ly:1.85}]}],
[[5,9],{s:'class',sign:{class:'NOBODY\nHERE'},fn:(u,t)=>{place('kid',[0,.2,'dance','joy',{y:1.45}],u,t)},cam:['fs',[0,1,.2],{d:7.4,ly:1.9}]}],
[[5,11],{s:'bed',e:'inN',fn:(u,t)=>{place('kid',[-1.6,-2.4,'cheer','joy',{y:1.5+abs(sin(u*6))*.9,nohat:1}],u,t);tag([-1.4,6.2,-2.4],'3:00 AM','white',{pop:u,z:110})},cam:['fs',[-1.4,.9,-2],{d:9,ly:2}],fl:[1.2,2.8,-3.2,0xffc070,14]}],
[[6,0],{s:'jail',fn:(u,t)=>{crowd(6,0,-.6,5.6,'stand','ang|open|o',{dz:.8},t,u);put('bars',0,0,.9);place('kid',[.2,3.1,'proud','smug',{yaw:PI,ao:.4,bo:.4}],u,t)},cam:{p:[.9,2.9,9.4],l:[.1,2.0,0],f:42}}],
[[7,0,-.06],{s:'jail',fn:(u,t)=>{place('kid',[0,1.6,'proud',t<le(7)?((t*9|0)%2?'one|half|t2':'one|half|sly'):'smug'],u,t);tag('kid','ZERO EXERCISE','gold',{pop:t-wt(7,0),z:100})},cam:['cu','kid',{d:5.4}]}],
[[8,0],{s:'road',fn:(u,t)=>{const h=wt(8,5)+.05,q=t-h;place('kid',q<0?[0,.4+u*.9,'walk','joy']:[0,2.6,'stand','ko',{lean:PI/2*S(q,0,.16),ao:.9,bo:.9,y:.25*S(q,0,.16)}],u,t);tag([0,4.5,2],'JANUARY 9','white',{pop:t-wt(8,2),z:96});if(q>.12)FX.burst(q-.12,0,.3,4.2,['#e8dcc8','#ffffff'],18,4)},cam:['fs',[0,0,2],{d:8.6,ly:1.7,h:1.2}]}],
[[9,0],{s:'road',fn:(u,t)=>{const k=S(t,wt(9,2)-.1,wt(9,5)+.1);place('kid',[0,mix(2.6,1.9,k),'stand',k<.9?'ang|shut|flat':'happy',{lean:PI/2*(1-k),af:mix(1.5,0,k),bf:mix(1.5,0,k),y:.35*(1-k)}],u,t)},cam:['fs',[0,0,2.2],{d:7.8,ly:1.45,h:.5}]}],
[[10,0],{s:'road',fn:(u,t)=>{place('kid',[0,1.8,'stand',t>wt(10,3)?'wor|wide|flat':'neu|side|flat'],u,t);tag('kid','PUSH-UPS: 1','red',{pop:t-wt(10,2),z:110})},cam:['cu','kid',{d:5,push:.2}],post:(O,u,t)=>{if(t>wt(10,3)+.15)cop(.5)(O,u,t)}}],
[[11,0,-.1],{s:'jail',fn:(u,t)=>{place('kid',[0,.4,'stand','neu|half|flat'],u,t);[['bro',-2.0],['teach',2.0]].forEach(([n,x],i)=>place(n,[x,-1,'point','laugh',{yaw:x<0?.9:-.9}],u,t));place('mayor',[-.2,-2.6,'cheer','laugh'],u,t);slam(u-.05,2);big('20 YEARS',300,190,'red',{k:back(cl((u-.2)/.18))})},cam:['fs',[0,.1,.2],{d:9.2,ly:2.0,push:.1}],sh:.03}]
]};
