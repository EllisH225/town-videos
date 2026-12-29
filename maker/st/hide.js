export const meta={title:"In this town, one game of hide and seek never ended",who:{},nar:[1.1,1.06],hl:"HIDE SEEK 1987 NEVER ENDED BUSH LAMP HOMEWORK POLE SEEKER NOTE YOU'RE IT NINETY EIGHT NINE ONE HUNDRED READY SEE YOU PHONE",tail:.7,music:[[0,'comedy'],[4,'scary'],[7,'none']]};
export const L=[
['N',"In this town, one game of hide and seek started in 1987. {.15} It never ended.",.15],
['N',"My grandpa hid in a bush. {.1} He gets mail there now.",.15],
['N',"My teacher's been a lamp for six years. {.1} She still gives homework.",.15],
['N',"The mayor's behind a pole. {.2} Nobody's told him.",.3],
['N',"But here's the weird part. Nobody knows who the seeker is."],
['N',"Some people say he gave up. {.1} Some people say he forgot.",.25],
['N',"Yesterday, I found a note in my old jacket.",.2],
['N',"It said, {.45} you're it.",.7],
['N',"Oh.",.6],
['N',"Okay. {.3} Ninety eight. {.25} Ninety nine. {.25} One hundred.",.45],
['N',"Ready or not. {.45} I can see you, holding your phone.",.9]];
export const sfx=[[0,7,'runs',.5],[0,11,'ding',.4],[0,-1,'boom',.5,-.1],[1,2,'boing',.5],[1,5,'pop',.4],[1,8,'ding',.4],[2,4,'pop',.6],[2,-1,'write',.4,-.3],[3,1,'boing',.4],[3,-1,'scratch',.35,.05],[4,5,'wind',.4],[4,9,'heart',.5],[5,5,'pop',.3],[6,4,'sparkle',.4],[7,2,'boom',.8],[7,3,'boom',.6],[8,0,'heart',.8,.2],[9,1,'tick',.7],[9,3,'tick',.8],[9,5,'tick',.9],[9,-1,'heart',.7],[10,0,'wind',.5],[10,3,'boom',.9],[10,-1,'heart',.8,.05]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,exp,abs,noteT}=X;
return[
[[0,0],{s:'yard',fn:(u,t)=>{[['f0',-2.2,1],['f4',-.8,-1],['maya',.7,1],['leo',2.1,-1]].forEach(([n,x,d],i)=>place(n,[x+d*u*.9,1.2+(i%2)*.9,'run','joy',{yaw:d*1.1}],u,t));big('HIDE!',320,240,'gold',{k:back(cl(u/.18))})},cam:['fs',[0,.1,1.4],{d:10,ly:1.9}]}],
[[0,9],{s:'yard',e:'sunset',fn:(u,t)=>{big('1987',330,300,'gold',{k:back(cl((t-wt(0,11)+.1)/.18))});put('bush',.5,0,1.8,{k:.95});const b=(t*.9%2)<.12?.1:1;[[.05,.98,3.45],[1.2,.85,3.3]].forEach(([x,y,z])=>[-.17,.17].forEach(d=>{X.orb(x+d,y,z,.28,.34*b,'#ffffff');X.orb(x+d,y-.02,z+.06,.14,.2*b,'#1a1228')}))},cam:['fs',[0,.1,1.4],{d:9,ly:1.8}]}],
[[1,0],{s:'yard',fn:(u,t)=>{place('grandpa',[0,1.2,'stand','side',{y:-.35+.12*sin(t*3)}],u,t);put('bush',0,0,2.2,{k:.95})},cam:['fs',[0,.1,1.8],{d:7.8,ly:1.75}]}],
[[1,6],{s:'yard',fn:(u,t)=>{place('grandpa',[-.45,1.2,'hold','happy',{y:-.35}],u,t);put('bush',-.45,0,2.2,{k:.9});put('mailb',1.55,0,2.0,{k:.95});put('note',-.45,1.75,3.0,{k:.34,rx:-.2});noteT(PR.note,'BILLS');tag([1.3,3.3,2],'BUSH #4','white',{pop:u-.25,z:84})},cam:['fs',[.3,.1,1.9],{d:7.8,ly:1.75}]}],
[[2,0],{s:'home',fn:(u,t)=>{place('teach',[1.0,-.4,'stand','neu|half|flat',{ao:.02}],u,t);put('shade',1.0,3.35,-.4,{k:.9});place('f4',[-1.2,.6,'stand','side',{yaw:.3}],u,t);tag([1.0,5.2,-.4],'LAMP','gold',{pop:t-wt(2,4),z:100})},cam:['fs',[0,.2,0],{d:9,ly:2.1}],fl:[1,4.6,1.4,0xffd890,20]}],
[[2,8],{s:'home',fn:(u,t)=>{place('teach',[0,.6,'hold','neu|half|flat'],u,t);put('shade',0,3.35,.6,{k:.9});put('note',0,1.78,2.0,{k:.44,rx:-.2});noteT(PR.note,'HOME\nWORK')},cam:['ms','teach',{d:7.4,ly:2.05}],fl:[1,4.6,2,0xffd890,20]}],
[[3,0],{s:'road',fn:(u,t)=>{place('mayor',[0,1.4,'stand','neu|shut|flat',{ao:-.1,bo:-.1}],u,t);X.pt(0,3,2.55,1,'#4a5068',0,.24,6,.24);X.pt(0,.2,2.55,1,'#3a4058',0,.6,.4,.6);X.pt(0,6,2.55,1,'#fff0b8',0,.8,.5,.8)},cam:['fs',[0,.1,1.6],{d:7.8,ly:1.9}]}],
[[3,5],{s:'road',fn:(u,t)=>{place('mayor',[0,1.2,'stand','neu|shut|smile'],u,t);X.pt(0,3,2.4,1,'#4a5068',0,.24,6,.24);X.pt(0,.2,2.4,1,'#3a4058',0,.6,.4,.6);[['f1',-2.1,.7],['f2',2.0,-.7]].forEach(([n,x,y])=>place(n,[x,1.7,'stand','neu|half|flat',{yaw:y}],u,t))},cam:['fs',[0,.1,1.6],{d:9.6,ly:1.95}]}],
[[4,0],{s:'road',e:'sunset',fn:(u,t)=>{place('kid',[0,1.2,'talk','worry'],u,t)},cam:['ms','kid',{d:7}]}],
[[4,5],{s:'road',e:'dread',fn:(u,t)=>{place('dad2',[0,-13+u*.8,'stand','glow',{yaw:0}],u,t);tag([0,5.6,-12],'?','red',{pop:t-wt(4,9)+.05,z:230})},cam:{p:[.4,2.2,1.4],l:[0,2.5,-12],f:36},sh:.03}],
[[5,0],{s:'yard',e:'sunset',fn:(u,t)=>{place('f1',[0,1.4,'shrug','worry'],u,t)},cam:['ms','f1',{d:7}]}],
[[5,6],{s:'shop',fn:(u,t)=>{place('f2',[0,.8,'shrug','up|side|flat'],u,t)},cam:['ms','f2',{d:7}]}],
[[6,0],{s:'bed',e:'inN',fn:(u,t)=>{place('kid',[0,.8,'hold','neu|down|flat',{hx:.15}],u,t);put('sweater',0,1.35,2.1,{k:.75,rx:-.3});if(t>wt(6,4)-.05)X.pt(.35,mix(1.4,1.95,back(cl((t-wt(6,4)+.05)/.2))),2.4,1,'#fffbe8',.2,.6,.42,.03)},cam:['fs',[0,.1,.9],{d:7.4,ly:1.9}],fl:[1.2,3.4,3.2,0xffc890,14]}],
[[7,0],{s:'bed',e:'inN',fn:(u,t)=>{put('note',.008*sin(t*38),2.5,1.4,{k:.64});noteT(PR.note,t>wt(7,2)-.06?(t>wt(7,3)-.04?"YOU'RE\nIT":"YOU'RE"):' ','#f0dfae','#8a1f2c',"YOU'RE\nIT")},cam:{p:[.08,2.45,5.8],l:[0,2.2,1.4],f:34},fl:[1,3.6,3.6,0xffc890,14]}],
[[8,0],{s:'bed',e:'inN',fn:(u,t)=>{place('kid',[0,.8,'stand',u<.55?'neu|open|flat':'neu|wide|flat'],u,t)},cam:['cu','kid',{d:5,push:.12}],fl:[1.2,3.4,3.2,0xffc890,12]}],
[[9,0],{s:'road',e:'night',fn:(u,t)=>{place('kid',[0,1.4,'cry','neu|shut|flat',{hx:.1}],u,t);const n=t>wt(9,5)-.05?['100',wt(9,5)]:t>wt(9,3)-.05?['99',wt(9,3)]:t>wt(9,1)-.05?['98',wt(9,1)]:null;if(n)big(n[0],350,330,n[0]=='100'?'red':'gold',{k:back(cl((t-n[1]+.05)/.16))})},cam:['ms','kid',{d:7.2,push:.2}],fl:[1.5,4.5,5,0xb8c8ff,18]}],
[[10,0],{s:'road',e:'dread',fn:(u,t)=>{const k=S(u,.1,.5);place('kid',[0,1.2,'stand','neu|half|flat',{hx:.35*(1-k)}],u,t)},cam:['cu','kid',{d:5.6,push:.12}],fl:[1.2,4,5,0xc8d0ff,22]}],
[[10,3,-.04],{s:'road',e:'dread',fn:(u,t)=>{place('kid',[0,1.2,'stand',t>wt(10,8)?'neu|open|teeth10':'neu|open|teeth6',{hz:.13*S(u,.5,1.4)}],u,t)},cam:['cu','kid',{d:5.2,push:.26}],fl:[.8,3.2,5.2,0xc8d0ff,26],sh:.03}]
]};
