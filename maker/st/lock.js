export const meta={look:'cine',cover:{t:['MY KEY OPENS', 'NOTHING'],tag:'THE KEY',who:'kid',face:'wor|wide|flat',pose:'stand',rim:0x8a5cff},title:"In this town, everybody's key opens something amazing. Except mine",who:{},nar:[1.2,1.1],hl:"KEY EXCEPT ME AMAZING FRIDAY SNOW FRIDGE CLICK SANDWICH BATHROOM MARCH GRANDMA EIGHTY FOUR DOOR HILL WIND SHEEP BOAT WIDER NOPE LOCKS WARM SEVEN MAYOR MINE CLOSED",tail:1.3,music:[[0,'comedy'],[12,'scary'],[14,'epic'],[19,'none'],[21,'heart'],[24,'none'],[25,'heart'],[30,'comedy'],[31,'none']]};
export const L=[
['N',"In this town, everybody is born with a key that opens something amazing. {.05} Except me."],//0
['N',"My neighbor's key opens a room where it's always Friday.",.08],//1
['N',"My teacher's opens a closet full of snow days. She won't share.",.08],//2
['N',"The mayor's opens everybody else's fridge. He says it's for safety.",.15],//3
['N',"But me? I've tried mine on everything."],//4
['N',"Doors. Gates. Cars. A boat. {.1} A sandwich.",.15],//5
['N',"It never opens anything. It just goes, click.",.15],//6
['N',"I tried it on the bathroom once. Mom hasn't been able to get in since March.",.12],//7
['N',"So at school, they call me Click.",.25],//8
['N',"The only person who never laughed was Grandma. I asked her what hers opens."],//9
['G',"Nothing good.",.25],//10
['N',"And she put on another sweater. Because this town is always cold."],//11
['N',"There's a door on the hill that's been open for eighty four years. Nobody can shut it.",.25],//12
['N',"Then, last night, it opened all the way.",.15],//13
['N',"The wind took the hats. Then the bikes. Then the sheep. Then the boat."],//14
['N',"The whole town ran up the hill with their keys."],//15
['D',"Everybody, turn!",.15],//16
['N',"And the door opened wider."],//17
['N',"Because that's all their keys can do.",.3],//18
['N',"Then everybody looked at me.",.25],//19
['K',"Nope, nope, nope.",.3],//20
['N',"But I thought about Mom's bathroom. And every door I ever tried. {.2} My key was never broken."],//21
['N',"It doesn't open things. {.25} It locks them.",.25],//22
['N',"I walked up. I couldn't even see. I put it in, and I turned it.",.35],//23
['N',"Click.",.8],//24
['N',"And for the first time in eighty four years, it was warm.",.2],//25
['N',"Everybody cheered. The sheep landed on the mayor.",.3],//26
['N',"But Grandma was crying. She showed me her key. It had the same number as the door.",.35],//27
['G',"I was seven. {.2} I just wanted to see.",.35],//28
['N',"I asked her what was in there. {.25} She just took off her sweater, and gave me a hug.",.35],//29
['N',"Nobody calls me Click anymore. Mom would still like her bathroom back.",.3],//30
['N',"Everybody's key opens something. {.25} Mine closed it.",1.0]];//31
export const sfx=[[0,8,'sparkle',.5],[0,13,'scratch',.4],[1,3,'click',.6],[1,5,'cheer',.4],[2,3,'door',.5],[2,7,'wind',.5],[3,2,'pop',.5],[3,6,'bubble',.4],[5,0,'click',.6],[5,1,'click',.6],[5,2,'click',.6],[5,4,'click',.6],[5,4,'horn',.3,.1],[5,6,'splat',.6],[6,7,'lock',.8],[7,1,'click',.5],[7,8,'knock',.8],[7,15,'fail',.4,-.1],[8,3,'cheer',.25],[9,7,'heart',.3],[10,0,'wind',.3],[11,2,'whoosh',.4],[11,6,'wind',.6],[12,2,'wind',.6],[12,13,'thud',.5],[13,4,'door',.8],[13,4,'storm',.8],[14,3,'whoosh',.6],[14,7,'whoosh',.6],[14,10,'baa',.8],[14,13,'horn',.5],[14,13,'whoosh',.6],[15,3,'runs',.8],[16,1,'click',.7],[17,3,'boom',.6],[17,3,'storm',.6],[19,0,'scratch',.4,-.1],[19,3,'heart',.7],[21,4,'knock',.5],[21,12,'heart',.5],[22,5,'sparkle',.6],[23,0,'storm',.7],[23,10,'click',.6],[24,0,'lock',1],[24,0,'boom',.45,.1],[25,4,'sparkle',.4],[26,1,'cheer',.6],[26,4,'thud',.9],[26,4,'baa',.7,.1],[27,8,'sparkle',.3],[29,9,'whoosh',.3],[29,17,'heart',.6],[30,7,'knock',.7],[31,5,'lock',.6,-.05],[31,-1,'knock',.75,.55]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,exp,abs,pcat,noteT,door,key,pt}=X;
const RK={c:0x9a8f86,e:0x201a14};// my key: dull grey
const mk=(x,y,z,c='#ffd02e')=>{pt(x,y+.28,z,1,c,0,.42,.36,.14);pt(x,y-.12,z,1,c,0,.13,.6,.13);pt(x+.14,y-.34,z,1,c,0,.22,.13,.12)};
const CC=['#ffd02e','#ff7ab0','#5fd0ff','#7bea7b','#c79aff','#ff9a4a','#ffffff','#ffe27a'];
const gust=(t,n=60,z0=-4,dir=1)=>{for(let i=0;i<n;i++){const q=(t*1.5+rnd(i))%1;pt((rnd(i+3)-.5)*3+(rnd(i+6)-.5)*13*q,.5+rnd(i+9)*6,z0+q*13,.09,'#e8e0ff',0,.5,.5,14)}};
const nope=(i,b='wor|wide')=>(u,t)=>t<le(i)?b+'|'+((t*10|0)%2?'t2':'o'):b+'|flat';
const HILL={border:'DO NOT\nOPEN'},DN=[0,3.2,-2.2,0xc8a8ff,40];
return[
[[0,0],{s:'plaza',nofount:1,fn:(u,t)=>{crowd(5,0,.4,7.4,'cheer','joy',{},t,u);for(let i=0;i<5;i++)mk((i/4-.5)*7.4,4.5+.25*sin(t*7+i),.9,CC[i]);key(0,6.6+.15*sin(t*4),1,{k:1.9*back(cl(u/.2+.3)),ry:.5*sin(t*3)})},cam:['ws',[0,.6,0],{d:13,h:.4,ly:3.4,push:.12}]}],
[[0,7],{s:'yard',fn:(u,t)=>{const o=1.9*S(u,.15,.6);door(.7,0,-.4,o,{v:0xfff0a0});place('maya',[-1.3,1.2,u>.45?'cheer':'point',u>.45?'joy':'happy',{yaw:.4}],u,t);if(u>.35)for(let i=0;i<30;i++){const q=((u-.35)*1.2+rnd(i))%1;pt(.7+(rnd(i+2)-.5)*5*q,2+(rnd(i+4)-.3)*4*q,-.2+q*4,.22,CC[i%8],t*6+i)}},cam:['fs',[0,.3,.4],{d:11.4,ly:2.1}]}],
[[0,13],{s:'road',fn:(u,t)=>{place('kid',[0,1.6,'hold','neu|half|flat'],u,t);key(0,.98,2.75,{k:.44,rz:.12*sin(t*3),...RK})},cam:['ms','kid',{d:6.2}]}],
[[1,0],{s:'yard',fn:(u,t)=>{door(.8,0,.2,0);place('f0',[-1.1,1.4,'point','happy',{yaw:.7}],u,t);mk(-.1,1.9,1.9)},cam:['fs',[0,.2,.8],{d:9.8,ly:2}]}],
[[1,5],{s:'home',fn:(u,t)=>{place('f0',[0,.8,'dance','joy'],u,t);FX.confetti(t,0,0,0,90,10);tag('f0','FRIDAY',(t*6|0)%2?'gold':'pink',{pop:t-wt(1,9)+.15,z:130})},cam:['fs',[0,.1,.8],{d:8.6,ly:2}]}],
[[2,0],{s:'class',sign:{class:' '},fn:(u,t)=>{door(1.0,0,-4.2,1.7*S(u,.2,.7),{v:0xe8f6ff,c:0x3f8fd0});place('teach',[-1.0,-3.0,'point','happy',{yaw:.5}],u,t);for(let i=0;i<60;i++){const q=(t*.9+rnd(i))%1;pt(1+(rnd(i+2)-.5)*5*q,3.2*(1-q*q)+rnd(i+4)*1.2,-4+q*4,.17,'#ffffff',t*3+i)}},cam:['fs',[0,.2,-3.4],{d:10.4,ly:2.1}]}],
[[2,9],{s:'class',sign:{class:' '},fn:(u,t)=>{place('teach',[0,-3.4,'proud',t>wt(2,10)?'one|shut|sly':'one|side|sly'],u,t);FX.snow(t,0,0,-2)},cam:['cu','teach',{d:5.4}]}],
[[3,0],{s:'home',fn:(u,t)=>{place('mayor',[-3.2,-2.9,'hold','smug',{yaw:-.15}],u,t);put('sand',-3.35,1.95,-1.6,{k:1});put('pizza',-4.9,4.25,-4.6,{k:.6,rx:.5});place('f3',[-1.7,-4.2,'stand','neu|half|flat',{yaw:-.8}],u,t)},cam:['fs',[-3.5,.1,-2.8],{d:8.6,ly:2.2,a:.12}]}],
[[3,6],{s:'home',fn:(u,t)=>{const c=(t*8|0)%2;place('mayor',[0,.6,'hold','one|side|'+(c?'t2':'flat')],u,t);put('sand',0,1.95,2.0,{k:.8,rx:.2});for(let i=0;i<8;i++){const q=(t*1.4+rnd(i))%1;pt((rnd(i+1)-.5)*.9,2.75-q*2,1.9,.12,'#f0c27a',i+t*4)}},cam:['ms','mayor',{d:6.8}]}],
[[4,0],{s:'road',fn:(u,t)=>{const c=wt(4,2)-.05;place('kid',[0,1.6,'hold',t<c?'up|open|smile':'neu|side|flat'],u,t);key(0,.98,2.75,{k:.44,rz:.3*sin(t*2.4),...RK})},cam:['fs',[0,0,1.6],{d:6.8,ly:1.55}]}],
[[5,0],{s:'home',fn:(u,t)=>{door(.75,0,-.2,0,{c:0x3f9a78});place('kid',[-.75,1.0,'point','neu|open|flat',{yaw:.9}],u,t);key(.15,1.5,1.0,{k:.55,rz:1.57,ry:.3,...RK})},cam:['fs',[0,.1,.4],{d:8.6,ly:1.8}],flash:0}],
[[5,1],{s:'yard',fn:(u,t)=>{for(let i=0;i<7;i++)pt(-.1+i*.42,.95,1.9,1,'#ffffff',0,.26,1.9,.12);pt(1.15,1.4,1.85,1,'#ffffff',0,2.9,.16,.1);place('kid',[-1.2,2.3,'point','neu|open|flat',{yaw:.9}],u,t);key(-.35,1.5,2.5,{k:.55,rz:1.57,...RK})},cam:['fs',[-.3,.1,1.9],{d:8.4,ly:1.5}]}],
[[5,2],{s:'road',fn:(u,t)=>{put('car',1.2,0,.6,{ry:-.5});place('kid',[-1.0,2.2,'point','neu|half|flat',{yaw:.8}],u,t);key(-.2,1.45,2.7,{k:.55,rz:1.57,...RK})},cam:['fs',[.1,.1,1.4],{d:9.2,ly:1.5}]}],
[[5,3],{s:'sea',fn:(u,t)=>{for(let i=0;i<30;i++)pt((rnd(i)-.5)*40,.02+.1*sin(t*2+i),-30+rnd(i+3)*30,1,'#49a8f0',0,3.4,.12,.5);pt(-1.2,.2,2,1,'#9a5a34',0,3.4,.5,3);put('boat',2.1,-.3+.12*sin(t*2),-.8,{k:.95});place('kid',[-1.1,1.9,'point','neu|half|flat',{y:.45,yaw:.8}],u,t);key(-.3,1.95,2.4,{k:.55,rz:1.57,...RK})},cam:['fs',[.5,.4,1],{d:12.4,ly:2.4}]}],
[[5,5],{s:'home',fn:(u,t)=>{const c=wt(5,6)-.03,q=t-c;put('sand',.55,1.35,1.7,{k:1.35,rx:.35,rz:q>0?.1*exp(-q*6)*sin(q*40):0});place('kid',[-.9,.8,'point','wor|down|flat',{yaw:.7}],u,t);key(-.05,2.05,1.95,{k:.6,rz:q>0?.75:1.1,...RK});if(q>0)for(let i=0;i<10;i++)pt(.5+(rnd(i)-.5)*3*q,1.9+rnd(i+3)*2*q-4*q*q,2.2,.15,['#6fd34a','#ff8a9a'][i%2],i)},cam:['fs',[-.05,.1,1.3],{d:7.4,ly:1.55}]}],
[[6,0],{s:'road',fn:(u,t)=>{place('kid',[0,1.6,'hold','sad'],u,t);key(0,.98,2.75,{k:.44,...RK})},cam:['ms','kid',{d:6.4}]}],
[[6,4],{s:'home',fn:(u,t)=>{const c=wt(6,7)-.05,q=t-c;door(0,0,0,0,{c:0x3f9a78});key(.72,1.62,.75,{k:.42,rx:-1.57,rz:q>0?1.57*S(q,0,.1):0,...RK});if(q>0)tag([.1,2.75,.4],'CLICK','white',{pop:q,z:130})},cam:{p:[1.1,2.2,4.6],l:[.45,1.75,0],f:36},sh:.02}],
[[7,0],{s:'bath',fn:(u,t)=>{door(.8,0,-.8,0,{c:0xe08a3a});place('kid',[-.8,.6,'point','happy',{yaw:.9}],u,t);key(.1,1.5,.5,{k:.5,rz:1.57,...RK})},cam:['fs',[0,.1,0],{d:9,ly:1.9}]}],
[[7,7],{s:'home',fn:(u,t)=>{door(.85,0,.4,0,{c:0xe08a3a});place('mom',[-.85,1.2,'knock','angry',{yaw:.85}],u,t)},cam:['fs',[0,.1,1],{d:9.6,ly:2.1}]}],
[[7,13],{s:'home',e:'sunset',fn:(u,t)=>{door(.85,0,.4,0,{c:0xe08a3a});place('mom',[-.7,1.6,'sit','neu|half|flat',{y:.05}],u,t);put('mug',.4,0,2.3);tag('mom','DAY 290','white',{pop:u-.1,z:104})},cam:['fs',[0,0,1.3],{d:9,ly:1.8}],fl:[1.5,4,4,0xffd0a0,14]}],
[[8,0],{s:'class',sign:{class:'CLICK'},fn:(u,t)=>{crowd(5,0,-3.6,8,'point','laugh',{dz:.6},t,u);place('kid',[0,.0,'stand','wor|down|frown',{hx:.2}],u,t);key(.62,.62,.35,{k:.45,...RK})},cam:['fs',[0,.2,-.6],{d:9.0,ly:2.3,push:.1}]}],
[[9,0],{s:'home',fn:(u,t)=>{place('gran',[0,.8,'idle','happy'],u,t);put('mug',.0,0,-9)},cam:['ms','gran',{d:6.8}]}],
[[9,8],{s:'home',fn:(u,t)=>{place('kid',[-1.0,1.3,'talk','up|open|t2',{yaw:.6}],u,t);const k=t>wt(9,11)-.1;place('gran',[.95,1.0,'hold',k?'neu|down|flat':'happy',{yaw:-.4}],u,t);if(k)key(.62,1.42,2.0,{k:.4,ry:.4,c:0x8a5cff,e:0x2a1060})},cam:['fs',[0,.1,1.1],{d:7.8,ly:1.75}]}],
[[10,0],{s:'home',fn:(u,t)=>{place('gran',[0,.8,'stand',t<le(10)?'wor|down|'+((t*9|0)%2?'t2':'flat'):'wor|down|flat'],u,t)},cam:['cu','gran',{d:5.3,push:.1}]}],
[[11,0],{s:'home',fn:(u,t)=>{const k=S(u,.15,.6);place('gran',[0,.8,k>.9?'proud':'lift',k>.9?'neu|half|flat':'neu|shut|flat'],u,t);put('sweater',0,mix(4.1,1.38,k),1.0,{k:.92});},cam:['ms','gran',{d:7.2}]}],
[[11,6],{s:'road',e:'sunset',fn:(u,t)=>{crowd(4,0,1.4,5.6,'stand','wor|shut|teeth2',{o:{af:1.3,bf:1.3,ao:-.3,bo:-.3,roll:(u,t)=>.03*sin(t*50)}},t,u);FX.snow(t,0,0,1)},cam:['fs',[0,.1,1.4],{d:9.2,ly:2}]}],
[[12,0],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{door(0,0,-3.4,.7+.06*sin(t*3),{k:1.35,t:'7'});gust(t,24)},cam:{p:[2.2,1.6,8.6],l:[1.2,2.9,-3],f:46},fl:DN}],
[[12,7],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{door(0,0,-3.4,.7+.06*sin(t*3),{k:1.35,t:'7'});gust(t,24);if(t>wt(12,10)-.1)tag([.3,6.7,-3.4],'84 YEARS','gold',{pop:t-wt(12,10)+.1,z:120})},cam:{p:[.9,2.4,4.6-0],l:[.2,3.2,-3.4],f:48},fl:DN}],
[[12,13],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{door(0,0,-3.4,.8+.1*sin(t*16),{k:1.35,t:'7'});place('mayor',[-2.6,-1.2,'lift','wor|shut|teeth4',{yaw:1.0,lean:.25,af:1.6,bf:1.6}],u,t);place('bro',[2.3,-1.4,'panic','shock',{yaw:-.5}],u,t);gust(t,24)},cam:{p:[.6,2.4,7.4],l:[0,2.7,-2.6],f:46},fl:DN,sh:.04}],
[[13,0],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{const c=wt(13,4)-.05,k=S(t,c,c+.5);door(0,0,-3.4,mix(.7,2.5,k),{k:1.35,t:'7',v:0xf0e6ff});gust(t,k>0?110:24);place('f2',[-3.2,1.6,k>0?'panic':'stand',k>0?'shock':'neu',{yaw:PI-.5}],u,t)},cam:{p:[.7,1.6,7.6],l:[0,3,-3],f:48},fl:[0,3.2,-1,0xd8c0ff,70],sh:.05}],
[[14,0],{s:'road',e:'dread',fn:(u,t)=>{const c=wt(14,3),q=Math.max(0,t-c);place('mayor',[0,1.2,'panic','shock',{nohat:q>0}],u,t);if(q>0){pt(0+q*4,4.2+q*4,1.2-q*2,1,'#5a5ae0',q*8,.94,.8,.9);pt(0+q*4,3.9+q*4,1.2-q*2,1,'#ffc42e',q*8,1.3,.14,1.2)}gust(t,80,-8)},cam:['ms','mayor',{d:8.4,ly:2.2}],fl:[0,5,6,0xc8b0ff,26],sh:.05}],
[[14,5],{s:'yard',e:'dread',fn:(u,t)=>{put('bike',-1.6+u*2.8,1.4+u*3.4,2,{rz:u*5,ry:.3,k:1.2});place('f1',[.9,.6,'run','shock',{yaw:.7}],u,t);gust(t,80,-8)},cam:['fs',[0,.4,1.6],{d:11,ly:2.4}],fl:[0,5,6,0xc8b0ff,26],sh:.05}],
[[14,8],{s:'yard',e:'dread',fn:(u,t)=>{pcat('sheep',[-1.8+u*2.6,1.3+u*2.4,2],{t,yaw:.8+u*3,rz:u*2.4,w:t*20,k:1});gust(t,80,-8)},cam:['fs',[0,.5,1.6],{d:8.6,ly:2.3}],fl:[0,5,6,0xc8b0ff,30],sh:.05}],
[[14,11],{s:'road',e:'dread',fn:(u,t)=>{put('boat',-1.6+u*2.2,1.7+u*2.6,-1.5,{rz:.3+u*.7,ry:.3,k:1.15});place('kid',[0,2.4,'look','up|up|o',{hx:-.3}],u,t);gust(t,80,-8)},cam:['fs',[0,.5,1],{d:11,ly:2.6}],fl:[0,5,6,0xc8b0ff,30],sh:.05}],
[[15,0],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{door(0,0,-9,2.4,{k:1.35,t:'7',v:0xf0e6ff});const z=5-u*2.6;[[-2.4,0],[-1,1.2],[.5,.2],[1.9,1.1]].forEach(([x,d],i)=>{place('f'+i,[x,z+d,'run','neu',{yaw:PI,af:2.8}],u,t);mk(x-.75,z*0+3.9,z+d,CC[i])});place('mayor',[.1,z-2.2,'run','neu',{yaw:PI}],u,t);gust(t,60,-9)},cam:{p:[1.4,3.8,11],l:[0,2.2,-4],f:46},fl:[0,5,2,0xd8c0ff,60],sh:.05}],
[[16,0],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{place('mayor',[0,1.2,'cheer',t<le(16)?'ang|open|'+((t*9|0)%2?'t3':'t2'):'ang|open|flat',{dy:0}],u,t);mk(-1.5,4.6,1.6,'#ffd02e');place('f1',[-2.1,-.8,'lift','angry'],u,t);place('f4',[2.1,-.8,'lift','angry'],u,t);gust(t,40,-9)},cam:['ms','mayor',{d:8.2,ly:2.2}],fl:[0,4,5,0xd8c0ff,30],sh:.03}],
[[17,0],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{const c=wt(17,3),k=S(t,c-.05,c+.3);door(0,0,-3.6,2.5,{k:mix(1.2,2.0,k),t:'7',v:0xffffff});[[-3,0],[-1.6,.8],[1.7,.8],[3.1,0]].forEach(([x,z],i)=>{place('f'+i,[x,z+1.4+k*1.3,k>.2?'panic':'lift','shock',{yaw:PI,lean:-.3*k}],u,t);mk(x,4.2,z+1.4+k,CC[i])});gust(t,120,-3)},cam:{p:[.5,3.0,10.6],l:[0,3.4,-3],f:48},fl:[0,4,-1,0xe8d8ff,80],sh:.09}],
[[18,0],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{[['f4',-1.9],['f5',0],['f6',1.9]].forEach(([n,x],i)=>{place(n,[x,1.4,'hold','wor|down|flat',{hx:.1}],u,t);mk(x,1.95,2.75,CC[i])});gust(t,40,-9)},cam:['fs',[0,.2,1.4],{d:8.8,ly:2}],fl:[0,4,6,0xd8c0ff,34],sh:.03}],
[[19,0],{s:'border',e:'dread',sign:{border:' '},fn:(u,t)=>{place('kid',[.2,4.8,'stand','neu',{yaw:PI}],u,t);crowd(6,0,-.6,7,'stand','neu|wide|flat',{dz:1.4},t,u);place('gran',[-1.5,1,'stand','wor|open|flat'],u,t);place('mayor',[1.6,.8,'point','wor|wide|flat'],u,t)},cam:{p:[1.1,3,10.8],l:[.1,2.1,0],f:42},fl:[0,6,6,0xd8c0ff,34]}],
[[20,0],{s:'border',e:'dread',sign:{border:' '},fn:(u,t)=>{place('kid',[0,2-u*.9,'walk',nope(20),{hy:.4*sin(t*17)}],u,t)},cam:['ms',[0,-.4,1.6],{d:6.0,ly:1.95}],fl:[0,4,6,0xd8c0ff,30]}],
[[21,0],{s:'home',fn:(u,t)=>{door(.85,0,.4,0,{c:0xe08a3a});place('mom',[-.85,1.2,'knock','wor|open|frown',{yaw:.85}],u,t)},cam:['fs',[0,.1,1],{d:9.6,ly:2.1}],post:(O)=>{O.fillStyle='rgba(255,235,200,.16)';O.fillRect(0,0,1080,1920)}}],
[[21,6],{s:'road',fn:(u,t)=>{const n=Math.floor(u/.42)%4;door(0,0,.2,0,{c:[0x3f9a78,0xe08a3a,0x3f8fd0,0xd0436a][n]});const w=.5+.5*sin(t*30);place('f'+n,[-.1,1.7,'knock','angry',{yaw:PI-.3}],u,t);tag([0,5.1,.2],'STUCK','red',{pop:(u%.42),z:120})},cam:['fs',[0,.2,.6],{d:9,ly:2.2}],post:(O)=>{O.fillStyle='rgba(255,235,200,.16)';O.fillRect(0,0,1080,1920)}}],
[[21,12],{s:'border',e:'dread',sign:{border:' '},fn:(u,t)=>{place('kid',[0,1.6,'hold',u>.7?'up|down|o':'wor|down|flat',{hx:.12}],u,t);key(0,.98,2.75,{k:.44,ry:.4*sin(t*2),...RK})},cam:['ms','kid',{d:6,push:.14}],fl:[1,3.4,5,0xffe0b0,24]}],
[[22,0],{s:'border',e:'dread',sign:{border:' '},fn:(u,t)=>{const k=S(t,wt(22,4)-.1,wt(22,5)+.15);place('kid',[0,1.6,'hold',k>.5?'ang|star|flat':'wor|open|flat'],u,t);key(0,mix(.98,1.02,k),2.8,{k:mix(.44,.56,k),c:k>.5?0xffc42e:0x9a8f86,e:k>.5?0xa06a00:0x201a14,ry:k*6.28});if(k>0)for(let i=0;i<18;i++){const q=(t*.9+rnd(i))%1,a=i*2.4;pt(cos(a)*(.5+q*1.6),1.4+sin(a)*(.5+q*1.6),2.6,.14*(1-q),'#ffe27a',t*4+i)}},cam:['ms','kid',{d:5.8,push:.12}],fl:[0,2.4,5,0xffd080,34]}],
[[23,0],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{door(0,0,-4.6,2.5,{k:1.7,t:'7',v:0xffffff});place('kid',[0,4.2-u*1.6,'walk','neu',{yaw:PI,lean:.32}],u,t);gust(t,140,-4)},cam:{p:[1.0,2.6,10],l:[0,2.8,-3],f:46},fl:[0,4,-1,0xe8d8ff,80],sh:.08}],
[[23,3],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{place('kid',[0,1.6,'stand','ang|shut|teeth3',{af:2.2,ao:-.3,lean:.12,hy:.08*sin(t*20)}],u,t);for(let i=0;i<70;i++){const q=(t*1.8+rnd(i))%1;pt((rnd(i+3)-.5)*8,rnd(i+9)*5,7-q*11,.09,'#ffffff',0,.5,.5,12)}},cam:['ms','kid',{d:6.4}],fl:[0,4,6,0xffffff,40],sh:.08}],
[[23,7],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{const c=wt(23,13),k=S(t,wt(23,11)-.1,c+.15);door(0,0,-3,2.4*(1-k),{k:1.35,t:'7',v:0xffffff});place('kid',[1.75,-1.2,'point','ang|open|teeth3',{yaw:PI+.75}],u,t);key(.95,2.17,-2.2,{k:.6,rx:-1.57,rz:1.57*S(t,c,c+.2),c:0xffc42e});gust(t,Math.floor(120*(1-k)),-3)},cam:{p:[-1.0,2.7,4.4],l:[.4,2.4,-2.6],f:46},fl:[0,4,0,0xe8d8ff,60],sh:.06}],
[[24,0,-.05],{s:'border',e:'dread',sign:HILL,fn:(u,t)=>{door(0,0,-3,0,{k:1.35,t:'7'});key(.97,2.17,-2.1,{k:.6,rx:-1.57,rz:1.57,c:0xffc42e,e:0x8a5a00});tag([.1,4.0,-2],'CLICK','gold',{pop:u-.05,z:190})},cam:{p:[.9,2.4,2.4],l:[.4,2.5,-3],f:42},fl:[1,3.4,0,0xffe0b0,24],flash:1}],
[[25,0],{s:'border',e:'sunset',sign:{border:'WARM'},fn:(u,t)=>{door(0,0,-3,0,{k:1.35,t:'7'});place('kid',[-.4,.9,'stand','neu|shut|smile',{hx:-.15}],u,t)},cam:{p:[1.2,2.3,8.4],l:[.4,2.4,-2],f:46}}],
[[25,7],{s:'border',e:'day',sign:{border:' '},fn:(u,t)=>{crowd(5,0,1,6.6,'stand','neu|shut|smile',{o:{hx:-.2}},t,u);place('leo',[0,2.6,'proud','happy'],u,t);for(let i=0;i<14;i++){const q=(t*.25+rnd(i))%1;pt((rnd(i+1)-.5)*9,1+q*5,2,.12,'#ffe88a',t+i)}},cam:['fs',[0,.2,1.4],{d:9.6,ly:2.1}]}],
[[26,0],{s:'border',sign:{border:' '},fn:(u,t)=>{crowd(6,0,-.4,7.4,'cheer','joy',{dz:1},t,u);place('kid',[0,2.2,'cheer','joy',{y:.6}],u,t);FX.confetti(t,0,1,1,90,11)},cam:['fs',[0,.3,1],{d:9.8,ly:2.3}]}],
[[26,2],{s:'border',sign:{border:' '},fn:(u,t)=>{const b=wt(26,4)+.06,q=t-b,y=Math.max(0,10*(1-Math.pow(cl((q+.34)/.34),2)));place('mayor',[0,1.4,q>0?'stand':'proud',q>0?'neu|x|flat':'happy',{nohat:1,sq:q>0?.86+.14*(1-exp(-q*9)):1}],u,t);if(q>-.34)pcat('sheep',[0,y+3.25,1.4],{t,yaw:.4,loaf:1});if(q>0)FX.burst(q,0,3.4,2,['#ffffff','#e8dcc8'])},cam:['fs',[0,.6,1.4],{d:9.4,ly:2.3}],sh:.03}],
[[27,0],{s:'border',e:'sunset',sign:{border:' '},fn:(u,t)=>{place('gran',[0,1.4,'stand','cry',{hx:.12}],u,t);put('sweater',0,1.38,1.62,{k:.92})},cam:['cu','gran',{d:5.6,push:.12}]}],
[[27,4],{s:'border',e:'sunset',sign:{border:' '},fn:(u,t)=>{place('gran',[0,1.2,'hold','wor|tear|flat'],u,t);key(.1,1.3,2.6,{k:.62,c:0x8a5cff,e:0x2a1060,t:'7'})},cam:['ms','gran',{d:6.4}]}],
[[27,9],{s:'border',e:'sunset',sign:{border:' '},fn:(u,t)=>{door(.95,0,-2.4,0,{k:1.35,t:'7'});key(-.5,2.75,1.0,{k:1.0,c:0x8a5cff,e:0x2a1060,t:'7'});place('kid',[1.9,.6,'stand','shock',{yaw:-.9}],u,t)},cam:{p:[0,2.7,9],l:[.1,2.6,-1],f:44}}],
[[28,0],{s:'border',e:'sunset',sign:{border:' '},fn:(u,t)=>{const sp=t<le(28)&&(t*9|0)%2;place('gran',[0,1.4,'stand','wor|tear|'+(sp?'t2':'flat'),{hx:.08}],u,t)},cam:['cu','gran',{d:5.1,push:.1}]}],
[[28,3],{s:'border',e:'night',sign:{border:' '},fn:(u,t)=>{door(0,0,-3,.5+.7*S(u,.2,1.6),{k:1.35,t:'7',v:0xf0e6ff});place('gran',[.3,.4,'stand','neu',{yaw:PI,k:.62,hair:'pony'}],u,t)},cam:{p:[1.0,2.2,6.4],l:[.1,2.3,-3],f:44},fl:[0,2.6,-1.2,0xd8c0ff,40]}],
[[29,0],{s:'border',e:'sunset',sign:{border:' '},fn:(u,t)=>{place('kid',[-1.0,1.5,'stand',t<wt(29,6)+.2&&(t*9|0)%2?'wor|up|t2':'wor|up|flat',{yaw:.6}],u,t);place('gran',[.95,1.2,'stand',t>wt(29,6)?'neu|down|smile':'wor|side|flat',{yaw:-.5}],u,t)},cam:['fs',[0,.1,1.4],{d:7.8,ly:1.8}]}],
[[29,7],{s:'border',e:'sunset',sign:{border:' '},fn:(u,t)=>{const c=wt(29,13)-.05,k=S(t,c,c+.4);place('gran',[mix(1,.5,k),1.2,k>0?'hug':'lift','neu|shut|smile',{yaw:-.6,hx:.2*k}],u,t);place('kid',[mix(-1.2,-.5,k),1.5,k>0?'hug':'stand',k>.5?'neu|shut|smile':'wor|up|flat',{yaw:.7}],u,t);if(k<=0)put('sweater',.9,mix(1.6,4.2,S(u,.1,.5)),1.5,{k:.9})},cam:['fs',[0,0,1.4],{d:7.6,ly:1.8,push:.1}],fx:['hearts',0,0,2.6,1.4]}],
[[30,0],{s:'class',sign:{class:' '},fn:(u,t)=>{place('leo',[-1.3,-2.4,'cheer','joy',{yaw:.3}],u,t);place('maya',[1.3,-2.4,'cheer','joy',{yaw:-.3}],u,t);place('kid',[0,-1.8,'proud','proud'],u,t)},cam:['fs',[0,.1,-2],{d:7.8,ly:1.9}]}],
[[30,5],{s:'home',fn:(u,t)=>{door(.85,0,.4,0,{c:0xe08a3a});place('mom',[-.85,1.2,'knock','angry',{yaw:.85}],u,t);tag('mom','DAY 291','white',{pop:u-.35,z:104})},cam:['fs',[0,.1,1],{d:9.6,ly:2.1}]}],
[[31,0],{s:'plaza',e:'sunset',nofount:1,fn:(u,t)=>{crowd(5,0,.4,7.2,'lift','happy',{},t,u);for(let i=0;i<5;i++)mk((i/4-.5)*7.2,4.6+.1*sin(t*5+i),.8,CC[i])},cam:['fs',[0,.4,.4],{d:10.4,ly:2.4}]}],
[[31,4],{s:'border',e:'sunset',sign:{border:' '},fn:(u,t)=>{const c=le(31)+.52,q=t-c;door(0,0,-2.4,0,{k:1.35,t:'7'});place('kid',[0,-.2,'sit',q>.1?'up|side|flat':'neu|shut|smile',{y:.05,hy:q>.1?.35*S(q,.1,.25):0}],u,t);key(.95,.42,.9,{k:.5,rz:.5,c:0xffc42e})},cam:['fs',[0,.2,-.8],{d:8.8,ly:2.3,push:.14}],sh:.012}]
]};
