export const meta={title:"In this town, whatever you're doing at midnight, you do all year",who:{},nar:[1.16,1.12],hl:"MIDNIGHT WHOLE YEAR SNEEZED TOILET PIZZA PLAN THREE TWO MARCH NINE THOUSAND ROOM LONGEST",tail:.5,music:[[0,'comedy'],[6,'none'],[8,'comedy']]};
export const L=[
['N',"In this town, whatever you're doing at midnight on New Year's Eve, you do for the whole year."],
['N',"My uncle sneezed. {.1} He's still going.",.15],
['N',"My teacher yawned. {.1} Longest year of my life.",.15],
['N',"The mayor was on the toilet. {.15} He runs the town from there now.",.3],
['N',"So this year, I had a plan. {.1} Midnight. One giant pizza."],
['N',"Ten seconds left. I picked up a slice.",.1],
['N',"Three. {.15} Two."],
['M',"Clean your room!",.55],
['N',"It's March.",.35],
['N',"I have cleaned my room nine thousand times."],
['N',"And Mom can't stop either."],
['M',"Clean your room!",.5]];
export const sfx=[[0,0,'cheer',.35],[0,7,'ding',.6],[0,16,'whoosh',.4],[1,2,'achoo',.9,-.35],[1,4,'achoo',.9,-.3],[1,-1,'achoo',.8,.05],[2,2,'fail',.35],[2,-1,'snore',.5,-.2],[3,5,'pop',.5],[3,-1,'water',.8,-.05],[4,6,'ding',.5],[4,10,'fanfare',.4,-.1],[5,2,'tick',.6],[5,4,'tick',.6],[5,-1,'pop',.4],[6,0,'boom',.5],[6,1,'boom',.6],[7,0,'door',.9,-.12],[7,0,'boom',.5],[7,-1,'scratch',.7,.02],[8,0,'wind',.3],[9,2,'steps',.5],[9,6,'tick',.5],[10,1,'pop',.4],[11,0,'boom',.6],[11,-1,'fail',.6,.05]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,exp,abs}=X;
const yell=(v,i)=>(u,t)=>t<le(i)?((t*9|0)%2?v+'|t3':v+'|t2'):v+'|frown';
return[
[[0,0],{s:'plaza',nofount:1,e:'night',fn:(u,t)=>{crowd(7,0,.4,8,'cheer','joy',{dz:2.4},t,u);place('kid',[0,2.6,'cheer','joy'],u,t);FX.confetti(t,0,1,0,90,13);big('11:59',330,250,'gold',{k:1+.05*sin(t*8)})},cam:['ws',[0,0,.6],{d:11.6,h:.7,ly:2.6,f:46}],fl:[0,6,6,0xffc070,40]}],
[[0,6],{s:'plaza',nofount:1,e:'night',fn:(u,t)=>{place('f0',[0,1.5,'dance','joy'],u,t);FX.confetti(t,0,1,0,80,12);big('MIDNIGHT',330,170,'gold')},cam:['fs','f0',{d:8.4,ly:1.9}],fl:[0,6,6,0xffc070,40]}],
[[0,12],{s:'road',fn:(u,t)=>{place('f0',[-.2,1.6,'dance','wor|half|flat'],u,t);place('f4',[1.9,.4,'stand','neu|half|flat',{yaw:-.7}],u,t);tag('f0','DAY 212','white',{pop:u-.1,z:120})},cam:['fs',[.1,0,1.4],{d:8.6,ly:1.95}]}],
[[1,0],{s:'home',e:'inN',fn:(u,t)=>{const h=wt(1,2)-.03,q=t-h;place('f3',[0,.9,'stand',q<0?'up|shut|o':'wor|shut|t3',{hx:q<0?-.35*S(u,0,.4):.5*exp(-q*3),sq:q<0?1.05:1-.15*exp(-q*8)}],u,t);if(q>0)FX.burst(q,0,2.6,1.9,['#ffffff','#cfefff'],22,6);big('11:59',300,150,'gold')},cam:['ms','f3',{d:6.6}],fl:[1.5,4,4,0xffd0a0,16]}],
[[1,3],{s:'yard',fn:(u,t)=>{const P=.62,q=(u%P)/P,n=61+Math.floor(u/P)*31;place('f3',[0,1.6,'stand',q<.45?'up|shut|o':'wor|x|t3',{hx:q<.45?-.35*q*2.2:.55*(1-(q-.45)*1.6)}],u,t);if(q>.45)FX.burst((q-.45)*P*2,0,2.5,2.6,['#ffffff','#cfefff'],16,6);tag('f3','DAY '+n,'white',{z:120})},cam:['ms','f3',{d:7.2}]}],
[[2,0],{s:'class',e:'inN',sign:{class:' '},fn:(u,t)=>{place('teach',[0,-3.4,'cheer',t>wt(2,2)-.25?'wor|shut|o':'happy',{hx:t>wt(2,2)-.25?-.3:0}],u,t);big('11:59',250,130,'gold')},cam:['fs',[0,.2,-3.4],{d:8,ly:1.95}],fl:[1.5,5,3,0xffd0a0,20]}],
[[2,3],{s:'class',sign:{class:'DAY 140'},fn:(u,t)=>{place('teach',[0,-4.4,'stand','wor|shut|o',{hx:-.25+.1*sin(t*2)}],u,t);[['kid',-1.35],['maya',0],['leo',1.35]].forEach(([n,x],i)=>place(n,[x,.6+(i%2)*.2,'stand',i==0?'neu|half|flat':'sleep',{hz:i?.28*(i-1.5)*2:0,hx:i?.25:0}],u,t))},cam:['fs',[0,.1,0],{d:8.6,ly:1.9}]}],
[[3,0],{s:'bath',e:'inN',fn:(u,t)=>{put('toilet',0,0,0,{k:1.15});place('mayor',[0,.35,'sit',u>.55?'up|wide|flat':'neu|down|flat',{y:1.05}],u,t);put('note',0,1.75,1.65,{k:.4,rx:-.25});X.noteT(PR.note,'NEWS');big('11:59',300,150,'gold')},cam:['fs',[0,.1,.2],{d:9.6,ly:2.5}],fl:[1.5,4,4,0xffe0b0,20]}],
[[3,6],{s:'plaza',stage:1,sign:{stage:'MAYOR'},fn:(u,t)=>{put('toilet',0,1.2,-6.4,{k:1.15});place('mayor',[0,-6.05,'sit','smug',{y:2.25,bf:2.7,bo:.2+.2*sin(t*9)}],u,t);[['f1',-2.1],['f5',2.1]].forEach(([n,x],i)=>place(n,[x,-1.5,'stand','neu|half|flat',{yaw:PI}],u,t))},cam:['fs',[0,1.2,-5],{d:9.6,ly:1.55,h:.7}]}],
[[4,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[0,.9,'think','smug'],u,t);FX.confetti(t,0,0,0,40,9)},cam:['ms','kid',{d:6.8}],fl:[1.5,4,4,0xffd0a0,18]}],
[[4,7],{s:'home',e:'inN',fn:(u,t)=>{const k=back(cl(u/.3));put('pizza',0,1.95,-1.3,{k:.9*Math.max(.05,k),rx:.32,ry:t*.5});place('kid',[0,-3.4,'cheer','star'],u,t);big('MIDNIGHT PIZZA',300,110,'gold')},cam:['fs',[0,.7,-2],{d:8,ly:1.75,h:1.3}],fl:[1.5,4,3,0xffd0a0,20]}],
[[5,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[0,.9,'hold','star',{hx:.05}],u,t);const n=Math.max(4,10-Math.floor(u*3.2));put('slice',.05,1.45,2.2,{k:.5,rz:.08*sin(t*7)});big('11:59:'+(60-n),300,150,'gold')},cam:['ms','kid',{d:6.4,push:.18}],fl:[1.5,4,4,0xffd0a0,18]}],
[[6,0],{s:'home',e:'inN',fn:(u,t)=>{const two=t>wt(6,1)-.06;place('kid',[0,.9,'hold','up|star|o',{af:1.9,bf:1.9}],u,t);put('slice',.0,mix(1.4,1.95,S(u,0,.9)),2.3,{k:.42,rx:-.5});big(two?'2':'3',340,360,two?'red':'gold',{k:1+.5*exp(-(t-wt(6,two?1:0)+.06)*7)})},cam:['cu','kid',{d:5.4,push:.2}],fl:[1.5,4,4,0xffd0a0,18]}],
[[7,0],{s:'home',e:'inN',flash:1,sh:.07,fn:(u,t)=>{place('mom',[0,.8,'point',yell('ang|wide',7)],u,t);big('0:00',300,200,'red')},cam:['cu','mom',{d:5.2,push:.16}],fl:[1.5,4,4,0xff9080,24]}],
[[7,2,.38],{s:'home',e:'inN',fn:(u,t)=>{const q=Math.min(1,u*2.4);place('kid',[0,.9,'stand','neu|wide|flat'],u,t);put('slice',.3,Math.max(.1,1.9-1.8*q*q),2.2,{k:.8,rz:q*2})},cam:['ms','kid',{d:6.2}],fl:[1.5,4,4,0xffd0a0,18]}],
[[8,0],{s:'bed',fn:(u,t)=>{place('kid',[.8,.9,'hold','neu|half|flat',{hy:.1*sin(t*8)}],u,t);put('broom',1.75+.3*sin(t*8),0,2.1,{rz:.25*sin(t*8)});big('MARCH',330,230,'white',{k:back(cl(u/.18))})},cam:['fs',[.6,0,.9],{d:8,ly:1.9}]}],
[[9,0],{s:'bed',fn:(u,t)=>{const n=Math.min(9000,Math.floor(8600+u*230));place('kid',[1.0,.9,'hold','wor|half|frown',{hx:.15}],u,t);put('broom',1.95+.3*sin(t*15),0,2.1,{rz:.3*sin(t*15)});for(let i=0;i<10;i++){const q=(t*1.6+rnd(i))%1;X.pt(1+(rnd(i+2)-.5)*2.4+q*(rnd(i+4)-.5)*2,.15+q*.8,2.2+rnd(i+5),.22*(1-q),'#e8dcc8',i)}big(n.toLocaleString('en-US'),320,190,'red')},cam:['fs',[.8,0,.9],{d:7.6,ly:1.85}]}],
[[10,0],{s:'bed',fn:(u,t)=>{place('mom',[.2,.6,'point','wor|half|flat',{bf:1.5+.05*sin(t*18)}],u,t);place('kid',[2.0,1.3,'stand','side',{yaw:-.6}],u,t)},cam:['fs',[.8,0,.8],{d:8,ly:1.95}]}],
[[11,0],{s:'bed',sh:.06,fn:(u,t)=>{place('mom',[0,.8,'point',yell('wor|tear',11)],u,t);big('#9,001',300,190,'red',{k:back(cl(u/.18))})},cam:['cu','mom',{d:5.2,push:.14}]}]
]};
