export const meta={look:'cine',cover:{t:['NEVER ANSWER', 'AT 9:04'],tag:'THE 9:04 CALL',who:'kid',face:'wor|wide|o',pose:'stand',rim:0xff3a24},title:"In this town, every phone rings at 9:04 and you never pick up",who:{},nar:[1.14,1.08],hl:"NEVER EVER NINE OH FOUR RINGS BANANA DRILLS SIXTY WRONG NUMBER BOAT GRANDMA GREEN QUIET BREATHING TOMORROW WORDS CLICK LATE HOUR SHEEP MINE NOBODY'S ME",tail:1.2,music:[[0,'scary'],[1,'comedy'],[5,'scary'],[9,'none'],[15,'scary'],[19,'heart'],[23,'scary'],[25,'comedy'],[26,'none']]};
export const L=[
['N',"In this town, every phone rings at nine oh four at night. {.1} And you never, ever pick up."],//0
['N',"It's not just the phones that work. Broken phones ring. Toy phones ring. {.1} My neighbor's banana rang.",.15],//1
['N',"At school, we do drills. Hands over ears. Count to sixty."],//2
['N',"The mayor says it's a wrong number. {.1} It's been a wrong number since nineteen sixty two.",.1],//3
['N',"He threw his phone in the sea. Now his boat rings.",.2],//4
['N',"And Grandma? She sits by hers every single night, with her hand on it. {.1} She never picks up. She just looks at the clock."],//5
['N',"I asked her once who it is."],//6
['G',"Somebody very polite. They always call on time.",.3],//7
['N',"Then last night, I dropped my phone. {.15} And my thumb hit the green button.",.3],//8
['N',"It went quiet. {.1} Every phone in town. All at once.",.3],//9
['N',"And then I heard somebody breathing.",.8],//10
['K',"It's me. {.25} I'm you, from tomorrow. I only get four more words.",.35],//11
['N',"I said, four more words for what?",.3],//12
['K',"Let Grandma answer hers.",.35],//13
['N',"Click.",.5],//14
['N',"So tonight, I sat down next to Grandma. Nine oh three. {.35} Nine oh four.",.7],//15
['N',"I said, Grandma, pick it up."],//16
['N',"She looked at me for a long time. Then she put it to her ear, and she smiled like a little kid.",.35],//17
['G',"You're late.",.4],//18
['N',"They talked for an hour. She laughed so loud, the sheep came over to complain.",.2],//19
['N',"She won't tell me who it was. But when she hung up, she put on her good coat, and she left the porch light on.",.35],//20
['N',"And then I remembered. I still had a call to make."],//21
['N',"So I picked up my phone. {.2} And I heard me. Breathing.",.35],//22
['K',"It's me. {.2} I'm you, from tomorrow.",.4],//23
['N',"And that was it. Nobody's phone rings at nine oh four anymore.",.1],//24
['N',"Best sleep this town ever had.",.4],//25
['N',"Except tonight, one phone rang. {.3} Mine.",.5],//26
['N',"And this time, {.25} it isn't me.",1.0]];//27
export const sfx=[[0,5,'ring',.55],[0,8,'ring',.3,.2],[0,16,'heart',.5],[1,8,'buzz',.5],[1,12,'ring',.35],[1,15,'boing',.5],[1,16,'ring',.45,.1],[2,4,'alarm',.18],[2,8,'tick',.5],[2,9,'tick',.5],[2,10,'tick',.5],[3,3,'ring',.2],[3,-1,'fail',.35,0],[4,1,'whoosh',.5],[4,6,'water',.6],[4,9,'ring',.45],[4,9,'horn',.25,.2],[5,3,'tick',.4],[5,5,'tick',.4],[5,20,'tick',.5],[5,-1,'tick',.5],[7,0,'wind',.3],[8,3,'whoosh',.4],[8,6,'thud',.6,-.1],[8,-1,'beep',.6,-.1],[9,2,'down',.35],[10,1,'breath',.7],[10,-1,'breath',.8,.05],[14,0,'click',1],[15,10,'tick',.7],[15,11,'tick',.7,.3],[15,13,'ring',.8,.2],[17,10,'click',.7],[18,1,'heart',.5,.2],[19,5,'sparkle',.4],[19,13,'baa',.8],[20,12,'click',.5],[20,-1,'click',.5,-.2],[21,3,'scratch',.4],[22,9,'breath',.7],[25,1,'snore',.5],[26,3,'heart',.6],[26,4,'ring',.85],[27,0,'ring',.4,-.1],[27,-1,'breath',.8,.1],[27,-1,'click',.8,1.6]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,big,FX,place,crowd,S,mix,wt,le,back,cl,exp,abs,pcat,noteT,cell,pt}=X;
const rg=t=>sin(t*70)*(((t*2)%1)<.76?1:0);// ringing shake
const dial=(x,y,z,t,r,o={})=>{const g=put('dial',x,y,z,{rz:r?.05*rg(t):0,...o});const l=o.off?1:0;g.h.visible=!l;g.h.position.y=.98+(r?.08*abs(rg(t)):0);g.m.color.set(o.c||0xe0404f);return g};
const waves=(x,y,z,t,c='#ffe27a')=>{for(let i=0;i<10;i++){const q=(t*2.2+i*.5)%1,a=(i/10)*2*PI;pt(x+cos(a)*(.9+q*1.1),y+sin(a)*(.8+q*.9),z,.16*(1-q)+.04,c,a)}};
const NL=[1.6,4.2,3,0xffb870,22],BL=[0,3,5,0x8fb0ff,26];
const talk=(i,b)=>(u,t)=>t<le(i)?b+'|'+((t*9|0)%2?'t2':'flat'):b+'|flat';
const phoneAt=(c,x,y,z,txt,bg,o)=>cell(x,y,z,txt,bg,o);
const tableG=(t,o={})=>{place('gran',[.1,-3.1,o.p||'stand',o.f||'neu|side|flat',{af:o.af??.9,ao:-.1,...o.o}],t,t)};
return[
[[0,0],{s:'home',e:'inN',fn:(u,t)=>{const r=t>wt(0,5)-.1;dial(0,1.86,-1.5,t,r,{k:1.25});if(r)waves(0,2.6,-1.3,t);big('9:04',330,250,'red',{k:1+.03*sin(t*12)})},cam:['fs',[0,1.0,-1.5],{d:5.6,ly:1.55,push:.14}],fl:[1.4,4,2,0xff9a80,26]}],
[[0,6],{s:'road',e:'night',fn:(u,t)=>{crowd(5,0,1.4,6.6,'hold','wor|down|flat',{o:{hx:.2}},t,u);for(let i=0;i<5;i++){const x=(i/4-.5)*6.6;pt(x+.04*rg(t+i),1.75,2.95,1,'#5dff8a',0,.5,.85,.08);pt(x,1.75,2.9,1,'#10131f',0,.62,1,.08)}big('9:04',330,190,'red')},cam:['ws',[0,0,1.2],{d:10.6,h:.6,ly:2.1,f:44}],fl:[0,2.6,6,0x8dffb0,20]}],
[[0,12],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[0,1.1,'stand',t>wt(0,15)-.1?'wor|wide|flat':'wor|open|flat',{hy:t>wt(0,14)?.35*sin(t*14)*(t<wt(0,16)?1:0):0}],u,t)},cam:['cu','kid',{d:5.2,push:.14}],fl:BL}],
[[1,0],{s:'home',e:'inN',fn:(u,t)=>{cell(0,2.3,1,'9:04','#e0304a',{rz:.06*rg(t),k:1.1})},cam:['fs',[0,1,1],{d:5.4,ly:1.35}],fl:[1.4,4,5,0xffd0a0,20]}],
[[1,7],{s:'home',e:'inN',fn:(u,t)=>{dial(.0,1.86,-1.4,t,1,{c:0x8a8f9f,rz:.35+.06*rg(t),k:1.1});pt(1.3,2.0,-.9,1,'#8a8f9f',.5,.3,.2,.4);pt(-1.2,2.0,-.8,1,'#23253a',.9,.2,.2,.3);for(let i=0;i<8;i++){const q=(t*1.6+rnd(i))%1;pt((rnd(i)-.5)*2.4*q,2.7+q*1.4,-1,.12*(1-q),'#ffe27a',i)}},cam:['fs',[0,1,-1.4],{d:5.6,ly:1.35}],fl:[1.4,4,2,0xffd0a0,24]}],
[[1,10],{s:'bed',e:'inN',fn:(u,t)=>{dial(.6,.05,1.2,t,1,{c:0xff8ccc,k:1.1});pt(.15,1.0,1.7,1,'#ffd23a',0,.24,.24,.24);pt(1.05,1.0,1.7,1,'#5fd0ff',0,.24,.24,.24);place('maya',[-1.0,1.0,'panic','shock',{k:.75,yaw:.4}],u,t);waves(.6,.9,1.2,t,'#ff8ccc')},cam:['fs',[-.1,.1,1.1],{d:7.4,ly:1.35}],fl:[1.5,3.4,5,0xffc0e0,24]}],
[[1,13],{s:'home',e:'inN',fn:(u,t)=>{const r=t>wt(1,16)-.05;place('f3',[0,.8,'hold',r?'up|wide|o':'neu|down|smile'],u,t);put('banana',.0,1.95+(r?.05*abs(rg(t)):0),2.15,{rz:r?.12*rg(t):0,k:.8});if(r)waves(0,1.9,2.2,t)},cam:['ms','f3',{d:7}],fl:[1.6,4,5,0xffd0a0,26]}],
[[2,0],{s:'class',sign:{class:'9:04'},fn:(u,t)=>{place('teach',[0,-4.2,'point','ang|open|'+((t*9|0)%2?'t3':'t2')],u,t);crowd(2,0,-2.6,3.4,'cry','neu|shut|flat',{dz:.2,o:{hx:.1}},t,u)},cam:['fs',[0,.3,-3],{d:9.6,ly:2.3}]}],
[[2,5],{s:'class',sign:{class:' '},fn:(u,t)=>{place('leo',[-.95,4.7,'cry','wor|shut|teeth2',{hx:.05}],u,t);place('kid',[.95,4.7,'cry','neu|side|flat',{hx:.05}],u,t)},cam:['fs',[0,.1,4.7],{d:7.8,ly:1.8}]}],
[[2,8],{s:'class',sign:{class:' '},fn:(u,t)=>{pcat('sheep',[0,.3,4.8],{t,yaw:-.25,loaf:1,sleep:0});const n=t>wt(2,10)-.05?'60':t>wt(2,9)-.05?'2':'1';big(n,360,230,'gold')},cam:['fs',[0,0,4.8],{d:7,ly:1.6}]}],
[[3,0],{s:'plaza',stage:1,sign:{stage:'9:04'},fn:(u,t)=>{place('mayor',[0,-5.8,'talk','smug',{y:1.2}],u,t)},cam:['fs',[0,1.2,-5.6],{d:9.2,ly:2.3}]}],
[[3,7],{s:'office',sign:{office:'MAYOR'},fn:(u,t)=>{place('mayor',[-.3,-3.6,'stand',t>wt(3,12)?'wor|side|flat':'one|open|sly',{y:.7}],u,t);if(t>wt(3,12)-.05)tag('mayor','1962','gold',{pop:t-wt(3,12)+.05,z:150})},cam:['ms',[0,1,-3],{d:7.2,ly:1.9}]}],
[[4,0],{s:'sea',e:'sunset',fn:(u,t)=>{for(let i=0;i<34;i++)pt((rnd(i)-.5)*40,.02+.1*sin(t*2+i),-34+rnd(i+3)*30,1,'#e88a68',0,3.4,.12,.5);pt(0,.2,1.6,1,'#9a5a34',0,5,.5,3);const c=wt(4,1)-.05,q=Math.max(0,t-c);place('mayor',[-.7,1.4,q>0?'point':'lift','angry',{y:.45,yaw:q>0?PI-.6:0}],u,t);cell(q>0?-.2+q*2.4:-.7,q>0?3.4+q*3.4-q*q*4.4:4.9,q>0?1-q*7:1.6,'9:04','#e0304a',{rz:q*9,k:.8})},cam:['fs',[0,.4,.6],{d:10.6,ly:2.4}]}],
[[4,7],{s:'sea',e:'night',fn:(u,t)=>{for(let i=0;i<34;i++)pt((rnd(i)-.5)*40,.02+.1*sin(t*2+i),-34+rnd(i+3)*30,1,'#2f57b0',0,3.4,.12,.5);const r=t>wt(4,9)-.05;put('boat',.1,-.3,-2.4,{rz:r?.05*rg(t):0,k:.95});place('mayor',[-.7,-2.6,r?'panic':'proud',r?'shock':'smug',{y:.85,k:.8}],u,t);if(r)waves(.1,2.6,-1.2,t)},cam:['fs',[0,.4,-2],{d:11.2,ly:2.6}],fl:[0,4,3,0xffe0b0,34],sh:.03}],
[[5,0],{s:'home',e:'inN',fn:(u,t)=>{tableG(t,{f:'neu|down|flat'});dial(-.75,1.86,-1.7,t,1,{k:.85})},cam:['fs',[-.2,.6,-2.4],{d:8.2,ly:1.85}],fl:[1.6,4,0,0xffb870,26]}],
[[5,8],{s:'home',e:'inN',fn:(u,t)=>{dial(0,1.86,-1.5,t,1,{k:1.15});place('gran',[.25,-3.0,'point','neu|down|flat',{bf:1.15,bo:-.3}],u,t)},cam:['fs',[0,1,-1.6],{d:6.6,ly:1.45}],fl:[1.6,4,0,0xffb870,26]}],
[[5,13],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[0,.9,'stand','wor|down|flat',{hy:.12*sin(t*3)}],u,t)},cam:['cu','gran',{d:5.4,push:.12}],fl:NL}],
[[5,17],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[-.55,.9,'stand','wor|up|flat',{yaw:.35,hx:-.2}],u,t);pt(1.25,4.2,-.6,1,'#fffbe8',0,1.9,1.9,.1);pt(1.25,4.2,-.65,1,'#5a3a2a',0,2.15,2.15,.1);const a=.42,b=1.57;for(let i=0;i<4;i++){const q=i*PI/2;pt(1.25+sin(q)*.78,4.2+cos(q)*.78,-.53,1,'#23253a',0,.12,.12,.06)}pt(1.0,4.2,-.5,1,'#23253a',0,.55,.12,.06);pt(1.4,4.28,-.5,1,'#23253a',0,.42,.08,.06);pt(1.25+.0,4.2+.34,-.48,1,'#ff3040',0,.05,.7,.05)},cam:['fs',[.2,.4,.4],{d:9,ly:2.3}],fl:NL}],
[[6,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[-.9,1.3,'talk','up|open|t2',{yaw:.6}],u,t);place('gran',[.95,1.0,'stand','neu|open|smile',{yaw:-.5}],u,t)},cam:['fs',[0,.1,1.1],{d:7.8,ly:1.8}],fl:NL}],
[[7,0],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[0,.8,'stand',talk(7,'neu|side'),{}],u,t)},cam:['cu','gran',{d:5.3,push:.12}],fl:NL}],
[[7,3],{s:'home',e:'inN',fn:(u,t)=>{dial(0,1.86,-1.5,t,1,{k:1.2});big('9:04',330,210,'red')},cam:['fs',[0,1.0,-1.5],{d:6,ly:1.6}],fl:[1.4,4,2,0xff9a80,26]}],
[[7,5],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[0,.8,'stand',t<le(7)?'neu|open|'+((t*9|0)%2?'t2':'smile'):'neu|down|smile'],u,t)},cam:['ms','gran',{d:6.6}],fl:NL}],
[[8,0],{s:'bed',e:'inN',fn:(u,t)=>{const c=wt(8,4)-.05,q=Math.max(0,t-c);place('kid',[0,1.2,q>0?'panic':'hold',q>0?'shock':'neu|down|flat'],u,t);cell(.05+q*.5,Math.max(.15,1.35+q*1.6-q*q*7),2.25+q*.5,'9:04','#e0304a',{k:.55,rz:q*6,rx:-.3})},cam:['fs',[0,0,1.4],{d:7.6,ly:1.6}],fl:BL}],
[[8,7],{s:'bed',e:'inN',fn:(u,t)=>{const c=wt(8,-1+13)-.05;const h=t>c;cell(0,1.9,1.4,h?'00:01':'9:04',h?'#1fa04a':'#e0304a',{k:1.15,rz:h?0:.05*rg(t)});const y=h?1.35:mix(.1,.75,cl(u/.8));pt(.15,y,1.75,1,'#f0b98d',0,.34,.7,.3)},cam:['fs',[0,.6,1.4],{d:5.6,ly:1.35}],fl:BL,sh:.02}],
[[9,0],{s:'bed',e:'inN',fn:(u,t)=>{place('kid',[0,1.2,'stand','up|wide|flat'],u,t)},cam:['cu','kid',{d:5.1,push:.1}],fl:BL}],
[[9,3],{s:'road',e:'dread',fn:(u,t)=>{crowd(6,0,0,7.6,'stand','neu|wide|flat',{dz:1.6,o:{hy:.5}},t,u);place('mayor',[0,2,'stand','neu|wide|flat'],u,t);for(let i=0;i<6;i++)pt((i/5-.5)*7.6,1.5,1.3,1,'#10131f',0,.5,.9,.08)},cam:['ws',[0,0,.6],{d:12,h:1,ly:2.2,f:44}],fl:[0,5,7,0x9fb0ff,34]}],
[[10,0],{s:'bed',e:'inN',fn:(u,t)=>{cell(.6,1.88,1.72,'00:07','#1fa04a',{k:.44,ry:-.75,rz:-.1});place('kid',[0,1.2,'stand','wor|sideR|flat',{af:2.05,ao:-.12}],u,t)},cam:['cu','kid',{d:5.8,push:.2}],fl:[2,2,4,0x6dffa0,11]}],
[[11,0],{s:'bed',e:'inN',fn:(u,t)=>{cell(0,2.1,1.4,'IT\'S ME','#10131f',{k:1.25,fg:'#5dff8a'});for(let i=0;i<13;i++)pt((i-6)*.075,1.45,1.55,1,'#5dff8a',0,.04,.08+.4*abs(sin(t*19+i*1.7))*(t<le(11)?1:0),.02)},cam:['fs',[0,.7,1.4],{d:5.2,ly:1.45,push:.1}],fl:BL}],
[[11,2],{s:'home',e:'inN',fn:(u,t)=>{place('kid2',[0,1.2,'stand',talk(11,'wor|wide'),{bf:2.05,bo:-.12}],u,t);tag('kid2','TOMORROW','blue',{pop:t-wt(11,5)+.05,z:110})},cam:['ms','kid2',{d:6.4,a:-.14}],fl:[-2,3,4,0x6d8cff,34],post:(O)=>{O.fillStyle='rgba(60,90,255,.16)';O.fillRect(0,0,1080,1920)}}],
[[11,6],{s:'home',e:'inN',fn:(u,t)=>{place('kid2',[0,1.2,'stand',talk(11,'wor|wide'),{bf:2.05,bo:-.12}],u,t);if(t>wt(11,9)-.05)big('4',340,300,'red',{k:back(cl((t-wt(11,9)+.05)/.18))})},cam:['cu','kid2',{d:6,a:-.14}],fl:[-2,3,4,0x6d8cff,34],post:(O)=>{O.fillStyle='rgba(60,90,255,.16)';O.fillRect(0,0,1080,1920)}}],
[[12,0],{s:'bed',e:'inN',fn:(u,t)=>{cell(.6,1.88,1.72,'00:19','#1fa04a',{k:.44,ry:-.75,rz:-.1});place('kid',[0,1.2,'stand',talk(12,'one|open'),{af:2.05,ao:-.12}],u,t)},cam:['cu','kid',{d:5.3}],fl:[2,2,4,0x6dffa0,11]}],
[[13,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid2',[0,1.2,'stand',talk(13,'wor|tear'),{bf:2.05,bo:-.12}],u,t);const n=[0,1,2,3].filter(k=>t>wt(13,k)-.05).length;big(''+(4-n),340,300,'red')},cam:['cu','kid2',{d:5.8,a:-.14,push:.12}],fl:[-2,3,4,0x6d8cff,34],post:(O)=>{O.fillStyle='rgba(60,90,255,.16)';O.fillRect(0,0,1080,1920)}}],
[[14,0,-.04],{s:'bed',e:'inN',fn:(u,t)=>{cell(0,2.0,1.4,'CALL\nENDED','#3a3f55',{k:1.2})},cam:['fs',[0,.6,1.4],{d:5.4,ly:1.4}],fl:BL}],
[[15,0],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[1.15,-3.1,'stand','neu|side|flat',{yaw:-.15}],u,t);place('kid',[-1.2,-3.0,'stand','wor|sideR|flat',{yaw:.15,k:1.15}],u,t);dial(0,1.86,-1.2,t,0,{k:.6})},cam:['fs',[-.1,.6,-2.4],{d:9.8,ly:1.95}],fl:[1.6,4,0,0xffb870,26]}],
[[15,8],{s:'home',e:'inN',fn:(u,t)=>{const f=t>wt(15,11)-.05;dial(0,1.86,-1.5,t,t>wt(15,13)+.25,{k:1.2});big(f?'9:04':'9:03',340,230,f?'red':'white',{k:f?1+.4*exp(-(t-wt(15,11)+.05)*7):1})},cam:['fs',[0,1.0,-1.5],{d:6.2,ly:1.6,push:.2}],fl:[1.4,4,2,0xff9a80,26]}],
[[16,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[-1.2,-3.0,'talk',talk(16,'wor|open'),{yaw:.5,k:1.15}],u,t);place('gran',[1.15,-3.1,'stand','wor|wide|flat',{yaw:-.3}],u,t);dial(0,1.86,-1.2,t,1,{k:.6})},cam:['fs',[-.1,.6,-2.4],{d:9.4,ly:1.95}],fl:[1.6,4,0,0xffb870,26],sh:.02}],
[[17,0],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[0,.8,'stand','wor|tear|flat',{hy:-.25}],u,t)},cam:['cu','gran',{d:5.4,push:.12}],fl:NL}],
[[17,8],{s:'home',e:'inN',fn:(u,t)=>{const k=S(t,wt(17,9),wt(17,13));place('gran',[0,.8,'stand',k>.5?'wor|shut|flat':'wor|down|flat',{af:mix(.6,2.1,k),ao:-.12}],u,t);X.pt(mix(.6,.62,k),mix(1.0,2.35,k),mix(1.7,1.55,k),1,'#e0404f',0,.22,.95,.28)},cam:['ms','gran',{d:6.4}],fl:NL}],
[[17,15],{s:'home',e:'inN',fn:(u,t)=>{const c=wt(17,17)-.05;place('gran',[0,.8,'stand',t>c?'wor|tear|smile':'wor|open|flat',{af:2.1,ao:-.12}],u,t);pt(.62,2.35,1.55,1,'#e0404f',0,.22,.95,.28)},cam:['cu','gran',{d:5.9,push:.12}],fl:[1.6,4.2,3,0xffc890,30]}],
[[18,0],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[0,.8,'stand',talk(18,'one|tear').replace?(t<le(18)?'one|tear|t2':'neu|happy|smile'):'neu',{af:2.1,ao:-.12}],u,t);pt(.62,2.35,1.55,1,'#e0404f',0,.22,.95,.28)},cam:['cu','gran',{d:5.6,push:.08}],fl:[1.6,4.2,3,0xffc890,32]}],
[[19,0],{s:'home',e:'inN',fn:(u,t)=>{place('gran',[0,.8,'dance','laugh',{af:2.1,ao:-.12,yaw:0}],u,t);pt(.62,2.4,1.55,1,'#e0404f',0,.22,.95,.28);tag('gran',t>wt(19,4)?'10:04':'9:30','gold',{z:110,pop:t-(t>wt(19,4)?wt(19,4):wt(19,0))})},cam:['fs',[0,.1,.8],{d:8,ly:1.95}],fl:[1.6,4.2,4,0xffc890,32]}],
[[19,8],{s:'yard',e:'night',fn:(u,t)=>{pcat('sheep',[0,0,1.8],{t,yaw:.35,hz:.1*sin(t*9),k:1.1});put('umb',9,0,0);tag([0,3.4,1.8],t>wt(19,13)-.1?'BAA.':'...','white',{pop:u-.1,z:130})},cam:['fs',[0,.1,1.6],{d:7.6,ly:1.8}],fl:[1,4,5,0xffe0a0,30]}],
[[20,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[-.95,1.3,'shrug','up|open|flat',{yaw:.5}],u,t);place('gran',[.95,1.0,'stand','one|sideR|sly',{yaw:-.2}],u,t)},cam:['fs',[0,.1,1.1],{d:7.8,ly:1.8}],fl:NL}],
[[20,8],{s:'home',e:'inN',fn:(u,t)=>{const c=wt(20,14);const k=S(t,c-.1,c+.4);place('gran',[0,.7,k>.9?'proud':'lift',k>.9?'neu|open|smile':'neu|shut|smile'],u,t);const y=mix(3.8,1.4,k);pt(0,y,.75,1,'#c02a5a',0,1.36,1.3,.86);pt(0,y+.02,1.2,1,'#ffd23a',0,.1,1.2,.04);pt(0,y+.7,.8,1,'#fff4e2',0,1.1,.2,.8)},cam:['ms','gran',{d:7.2}],fl:NL}],
[[20,17],{s:'yard',e:'night',fn:(u,t)=>{const on=t>wt(20,22)-.1;place('gran',[-.2,-3.6,'stand','neu|open|smile'],u,t);pt(.9,3.3,-6.4,1,on?'#fff0b0':'#30364f',0,.5,.6,.3);if(on)for(let i=0;i<16;i++){const q=(t*.4+rnd(i))%1;pt(.9+(rnd(i+1)-.5)*3*q,3.3+(rnd(i+4)-.5)*3*q,-6,.1*(1-q),'#ffe9a0',i)}},cam:{p:[.8,2.4,4.6],l:[.1,2.3,-5],f:46},fl:[.9,3.4,-4.4,0xffd890,9]}],
[[21,0],{s:'bed',e:'inN',fn:(u,t)=>{const c=wt(21,3)-.05;place('kid',[0,1.1,t>c?'panic':'idle',t>c?'shock':'neu|open|smile'],u,t)},cam:['ms','kid',{d:6.4}],fl:BL}],
[[21,4],{s:'bed',e:'inN',fn:(u,t)=>{cell(0,2.0,1.4,'CALL\nME','#1fa04a',{k:1.2,rz:.02*sin(t*30)})},cam:['fs',[0,.6,1.4],{d:5.4,ly:1.4}],fl:BL}],
[[22,0],{s:'bed',e:'inN',fn:(u,t)=>{const k=S(t,wt(22,2),wt(22,5));place('kid',[0,1.1,'stand','wor|open|flat',{bf:mix(.6,2.05,k),bo:-.12}],u,t);cell(mix(-.45,-.6,k),mix(1.1,1.88,k),mix(1.9,1.62,k),'...','#1fa04a',{k:.44,ry:.75*k})},cam:['ms','kid',{d:6}],fl:BL}],
[[22,6],{s:'bed',e:'inN',fn:(u,t)=>{cell(-.6,1.88,1.62,'...','#1fa04a',{k:.44,ry:.75,rz:.1});place('kid',[0,1.1,'stand',t>wt(22,8)?'wor|wide|flat':'wor|side|flat',{bf:2.05,bo:-.12}],u,t);tag('kid','YESTERDAY','blue',{pop:t-wt(22,8)+.05,z:100})},cam:['cu','kid',{d:6,push:.14}],fl:[-2,2,4,0x6dffa0,11]}],
[[23,0],{s:'home',e:'inN',fn:(u,t)=>{place('kid',[0,1.2,'stand',talk(23,'wor|wide'),{bf:2.05,bo:-.12}],u,t);cell(-.6,1.88,1.72,'...','#1fa04a',{k:.44,ry:.75,rz:.1})},cam:['cu','kid',{d:6,a:-.14,push:.1}],fl:[-2,3,4,0x6d8cff,34],post:(O,u)=>{O.fillStyle='rgba(60,90,255,.16)';O.fillRect(0,0,1080,1920)}}],
[[24,0],{s:'road',fn:(u,t)=>{crowd(5,0,1.2,6.8,'cheer','joy',{},t,u);place('mayor',[0,-1,'cheer','joy'],u,t);FX.confetti(t,0,1,1,80,11)},cam:['fs',[0,.2,1],{d:9.8,ly:2.2}]}],
[[24,5],{s:'home',e:'inN',fn:(u,t)=>{dial(0,1.86,-1.5,t,0,{k:1.2});big('9:04',330,210,'white');if(t>wt(24,10)-.1)tag([1.1,3.2,-1.2],'z','blue',{pop:t-wt(24,10)+.1,z:120})},cam:['fs',[0,1.0,-1.5],{d:6,ly:1.6}],fl:[1.4,4,2,0xffd0a0,20]}],
[[25,0],{s:'bed',e:'inN',noblanket:0,fn:(u,t)=>{pcat('sheep',[-1.6,1.55,-2.0],{t,yaw:.2,loaf:1,sleep:1});put('banana',.75,.3,1.5,{k:.7});for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;tag([-1+q*.8,3.4+q*1.6,-1.6],'z','white',{z:60+q*70})}},cam:['fs',[-1,.4,-1],{d:9.2,ly:1.9}],fl:[2,4,3,0x9fb0ff,26]}],
[[26,0],{s:'bed',e:'inN',fn:(u,t)=>{const r=t>wt(26,4)-.05;place('kid',[-1.6,-3.6,'stand',r?'neu|wide|flat':'neu|shut|smile',{y:.9,k:1}],u,t);if(r){pt(1.1,1.75,-3.9,1,'#5dff8a',.0,.7,.1,.4);waves(1.1,2.0,-3.6,t,'#ff5a6a')}},cam:{p:[.4,2.8,3.4],l:[-.5,2.3,-3.6],f:44},fl:[1.4,2.6,-2.6,0xff7080,24]}],
[[26,5],{s:'bed',e:'inN',fn:(u,t)=>{cell(0,2.0,1.4,'9:04','#e0304a',{k:1.25,rz:.05*rg(t)});waves(0,2.0,1.2,t,'#ff5a6a')},cam:['fs',[0,.6,1.4],{d:5.8,ly:1.4,push:.1}],fl:[0,3,5,0xff7080,24],sh:.02}],
[[27,0],{s:'bed',e:'dread',fn:(u,t)=>{cell(.6,1.88,1.72,'00:04','#1fa04a',{k:.44,ry:-.75,rz:-.1});place('kid',[0,1.2,'stand',t>wt(27,5)-.05?'wor|wide|flat':'wor|sideR|flat',{af:2.05,ao:-.12}],u,t);},cam:['cu','kid',{d:5.6,push:.3}],fl:[2,2.2,4,0x6dffa0,13]}],
[[27,5,.85],{s:'bed',e:'dread',fn:(u,t)=>{cell(0,2.0,1.4,'?\n ','#10131f',{k:1.25,fg:'#ff5a6a'});for(let i=0;i<13;i++)pt((i-6)*.075,1.45,1.55,1,'#ff5a6a',0,.04,.08+.42*abs(sin(t*15+i*1.7))*cl(u*3),.02)},cam:['fs',[0,.65,1.4],{d:5.6,ly:1.4,push:.16}],fl:[0,3,5,0xff7080,14],sh:.02}]
]};
