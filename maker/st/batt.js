export const meta={title:'In this town, everyone has a battery',who:{G:'gran'},hl:'BATTERY ZERO HUNDRED PERCENT FOUR LOW POWER MODE TREE THIRTY ONE WON GRANDMA STREET RACING BEEP',music:[[0,'comedy'],[7,'soft'],[9,'comedy'],[11,'none'],[12,'epic'],[15,'soft'],[18,'comedy'],[19,'heart'],[22,'party']]};
export const L=[
['N',"In this town, everybody has a battery. And when it hits zero, you shut down. Wherever you are."],//0
['N',"The gym guy is always at a hundred."],//1
['N',"My teacher hits one percent every Monday. At nine oh one.",.2],//2
['N',"Babies are at two percent all day. {.1} And then at three in the morning, {.1} four hundred.",.25],//3
['N',"And my grandma has been on four percent since 1987. {.1} Nobody knows how.",.3],//4
['N',"But my battery's broken. I charge it all night, and I wake up at thirty."],//5
['N',"So I'm last at everything. I shut down in the middle of the school play. {.15} I was a tree.",.35],//6
['N',"Then came the big one. The town marathon. First prize is a brand new battery."],//7
['N',"Right before the start, Grandma grabbed my arm. And she whispered,",.1],//8
['G',"Low power mode.",.5],//9
['N',"The race started. Everybody went crazy. The gym guy was flying."],//10
['N',"A hundred. Sixty. Ten. {.25} Beep.",.45],//11
['N',"They dropped like flies."],//12
['N',"So I turned everything off. No talking. No waving. No thinking.",.2],//13
['N',"One percent. {.2} I took one step. {.2} Then I took another one."],//14
['N',"It took me six days.",.35],//15
['N',"I crossed the line, and I won! {.2} Nobody clapped. They were all flat.",.35],//16
['N',"They gave me the new battery. One hundred percent. Forever."],//17
['N',"I looked at it. {.2} Then I looked at Grandma.",.3],//18
['N',"Three percent.",.6],//19
['N',"So I gave it to her.",.6],//20
['N',"She's at a hundred now. She's eighty-six years old."],//21
['N',"And last night, she got arrested for street racing.",1.1]];//22
export const sfx=[[0,5,'pop',.5],[0,14,'down',.8],[0,-1,'thud',.7,-.5],[1,3,'up',.6],[2,5,'beeps',.5],[2,-1,'down',.6,-.3],[2,-1,'thud',.6,.05],[3,4,'down',.4],[3,-1,'alarm',.5,-.3],[3,-1,'glass',.4,-.1],[4,7,'beep',.5],[5,3,'buzz',.5],[5,-1,'beeps',.5,-.2],[6,7,'down',.7],[6,-1,'thud',.8,0],[7,6,'fanfare',.5],[7,-1,'sparkle',.6,-.4],[9,0,'boom',.5],[10,0,'horn',.7],[10,1,'cheer',.6],[10,3,'runs',.6],[10,-1,'whoosh',.6,-.2],[11,1,'beep',.5],[11,2,'beep',.6],[11,3,'beep',.7],[11,4,'beeps',.7],[11,4,'down',.8,.1],[12,2,'thud',.7],[12,3,'thud',.7],[12,-1,'thud',.7,-.1],[12,-1,'thud',.6,.1],[13,4,'click',.8],[13,6,'click',.6],[13,8,'click',.6],[13,10,'down',.5],[14,3,'thud',.5],[14,8,'thud',.5],[15,3,'tick',.6],[15,4,'tick',.6],[16,7,'ding',.8],[16,-1,'wind',.6,-.5],[17,2,'up',.8],[17,-1,'sparkle',.7,-.4],[18,-1,'beep',.5,-.1],[19,0,'heart',.7],[20,3,'up',1,0],[20,-1,'sparkle',.7,.1],[21,4,'cheer',.4],[22,1,'truck',.7],[22,4,'alarm',.8],[22,-1,'whoosh',.8,-.3],[22,-1,'alarm',.6,.3]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,FX,place,crowd,S,sg,mix,wt,le,back,cl,exp,abs,C,ov,txt,scr}=X;
// battery gauge drawn above a head
const bat=(who,p,o={})=>{const n=Math.round(p);X.gauge(who,n,o)};
const fall=(n,x,z,c,t,u,ps='run',f='happy',o={})=>{const k=S(t,c,c+.22);place(n,[x,z,k>.02?'stand':ps,k>.3?'ko':f,{lean:k>.02?PI/2*k:.2,y:.3*k,ao:k>.02?.6:.05,bo:k>.02?.6:.05,...o}],u,t)};
return[
[[0,0],{s:'road',fn:(u,t)=>{const z=-10+u*3.4;[['f0',-1.7,0,82],['f2',0,1.4,64],['bro',1.8,-.6,100],['f5',-.6,-3,37],['f4',1.3,-3.6,12]].forEach(([n,x,d,p])=>{place(n,[x,z+d,'walk','happy'],u,t);bat(n,p-u*2)})},cam:{p:[.9,4.2,4.4],l:[0,2.0,-7],f:46}}],
[[0,8],{s:'plaza',nofount:1,fn:(u,t)=>{const c=wt(0,14),k=S(t,c+.35,c+.6),p=Math.max(0,5-(u/(c-wt(0,8)+.2))*5);place('f3',[0,1.4,k>0?'stand':'talk',k>.3?'ko':p<2?'worry':'happy',{lean:PI/2*k,y:.3*k,mute:1}],u,t);if(k<.5)bat('f3',p,{red:p<3});place('f2',[-2.6,0,'stand','side',{yaw:.5}],u,t)},cam:['fs',[0,0,1.6],{d:10.4,ly:2}]}],
[[0,16],{s:'yard',fn:(u,t)=>{place('f1',[0,2,'dead','ko',{y:.3}],u,t);place('f6',[-2.2,3.4,'dead','ko',{y:.3,yaw:1}],u,t);place('dad',[1.9,.6,'stand','ko',{lean:.5,y:0}],u,t)},cam:['ws',[0,0,2],{d:12.5,h:5,ly:.8,f:42}]}],
[[1,0],{s:'court',fn:(u,t)=>{X.pt(0,4.35,1.65,1,'#23253a',0,4.6,.14,.14);[-1,1].forEach(s=>X.pt(s*2.1,4.35,1.65,1,'#e0322f',0,.36,1.3,1.3));place('bro',[0,1.6,'lift','joy'],u,t);bat('bro',100,{up:1.1})},cam:['fs','bro',{d:9.6,ly:1.95}],sh:.03}],
[[2,0],{s:'class',sign:{class:'MONDAY 9:01'},fn:(u,t)=>{const c=wt(2,9),k=S(t,c+.1,c+.3);place('teach',[0,-3.4,k>0?'stand':'point',k>.3?'ko':'worry',{lean:1.25*k}],u,t);if(k<.5)bat('teach',1,{red:1})},cam:['fs',[0,.3,-3],{d:9.4,ly:2.1}]}],
[[3,0],{s:'home',fn:(u,t)=>{put('crib',0,0,.6);put('baby',0,.95,.5,{rx:-.5});X.gauge([0,3.2,.6],2,{red:1})},cam:['fs',[0,0,.6],{d:6.6,h:1.4,ly:1.4}]}],
[[3,8],{s:'home',e:'inN',fn:(u,t)=>{const a=t*13;put('crib',0,0,-1.2);put('baby',cos(a*.55)*2.0,1.2+abs(sin(a))*1.7,.6+sin(a*.55)*1.1,{ry:-a*.55,rz:sin(a)*.6,k:1.2});place('dad',[-1.7,-.4,'stand','neu|half|flat',{}],u,t);place('mom',[1.7,-.4,'stand','neu|half|flat',{}],u,t);if(t>wt(3,14)-.1)X.gauge([0,5.4,.6],400,{pop:t-wt(3,14)+.1,big:1});else tag([0,5.4,.6],'3:00 AM','white',{z:120,pop:u})},cam:['fs',[0,0,0],{d:10.2,ly:2}],fl:[0,4.8,3,0xffd0a0,16],sh:.05}],
[[4,0],{s:'yard',fn:(u,t)=>{put('chair',0,0,1);place('gran',[0,1.1,'sit','sly',{y:.95}],u,t);bat('gran',4,{red:1});if(t>wt(4,8)-.1)tag([0,5.35,1],'SINCE 1987','white',{bg:'#8a3fd0',z:72,pop:t-wt(4,8)+.1})},cam:['fs',[0,0,1],{d:8.6,ly:1.9}]}],
[[4,10],{s:'ward',fn:(u,t)=>{place('doc',[-.9,.8,'shrug','worry',{yaw:.25}],u,t);place('gran',[1.0,.7,'stand','smug',{yaw:-.15}],u,t);bat('gran',4,{red:1})},cam:['fs',[0,0,.7],{d:8.2,ly:1.9}]}],
[[5,0],{s:'bed',e:'inN',fn:(u,t)=>{place('kid',[-1.6,-3.6,'sit','sleep',{y:1.45,nohat:1,hz:.15}],u,t);bat('kid',28+u,{ch:1});X.pt(.3,1.6,-4,1,'#23253a',.5,3.0,.07,.07)},cam:['fs',[-1.4,.7,-2.6],{d:8.4,ly:1.95}],fl:[1.2,2.8,-3.2,0xffc070,12]}],
[[5,9],{s:'bed',fn:(u,t)=>{place('kid',[-1.6,-3.6,'sit','neu|half|flat',{y:1.45,nohat:1}],u,t);bat('kid',30,{pop:t-wt(5,14)})},cam:['ms','kid',{d:7.6}]}],
[[6,0],{s:'court',sign:{score:'LAST'},fn:(u,t)=>{place('kid',[0,1,'run','neu|half|o'],u,t);bat('kid',9,{red:1});['f0','f4','leo'].forEach((n,i)=>place(n,[(i-1)*2,-9-u*5,'run','joy',{yaw:PI}],u,t))},cam:['fs','kid',{d:9.4}]}],
[[6,5],{s:'plaza',stage:1,sign:{stage:'PLAY'},fn:(u,t)=>{const c=wt(6,18)-.05,k=S(t,wt(6,8),wt(6,8)+.35),z=t>c;place('kid',[0,-5.8,'stand',k>.5?'ko':'neu|wide|flat',{y:1.2+.2*k,lean:PI/2*k,ao:2.0,bo:2.0,nohat:1,hair:'bald'}],u,t);place('maya',[-2.2,-6.6,'stand',k>.5?'shock':'happy',{y:1.2,yaw:.4}],u,t);place('leo',[2.2,-6.6,'stand',k>.5?'shock':'happy',{y:1.2,yaw:-.4}],u,t);if(k<.5){for(let i=0;i<9;i++)X.pt((rnd(i)-.5)*1.4,3.5+rnd(i+2)*.9,-5.8+(rnd(i+4)-.5)*.8,.8,i%2?'#46b84e':'#5fcf4f',i);bat('kid',1,{red:1,up:.8})}else{for(let i=0;i<9;i++)X.pt((rnd(i)-.5)*1.5,1.45+rnd(i+2)*.35,-3.6+(rnd(i+4)-.5)*.5,.45,i%2?'#46b84e':'#5fcf4f',i)}if(z)tag([0,5.0,-5.8],'TREE','green',{pop:t-c,z:140})},cam:['fs',[0,1.2,-5.4],{d:9.4,ly:1.5,h:.6}]}],
[[7,0],{s:'plaza',stage:1,sign:{stage:'RACE'},fn:(u,t)=>{crowd(5,0,-3,8,'cheer','joy',{o:{y:-.0}},t,u);place('mayor',[0,-6,'mic','joy',{y:1.2}],u,t);FX.confetti(t,0,1,-5)},cam:['fs',[0,.8,-4],{d:12,ly:2.5}]}],
[[7,8],{s:'plaza',stage:1,sign:{stage:'PRIZE'},fn:(u,t)=>{const b=put('batt',0,1.25+.1*sin(t*3),-5.6,{ry:.4*sin(t*2),k:1.15});FX.burst(u,0,2.6,-5.2,['#4dff7a','#fff'],24,5)},cam:['fs',[0,1.2,-5.6],{d:7,ly:1.5,h:.4}]}],
[[8,0],{s:'road',fn:(u,t)=>{place('kid',[-.55,0,'stand',t>wt(8,4)?'shock':'happy',{yaw:.3,hy:t>wt(8,4)?.5:0}],u,t);place('gran',[.95,-.1,'stand','ang|open|flat',{yaw:-.6,af:0,bf:1.3,bo:-.1,hx:.1}],u,t);bat('kid',30);bat('gran',4,{red:1})},cam:['fs',[.2,0,0],{d:7.8,ly:1.75}]}],
[[9,0],{s:'road',e:'sunset',c:{gran:[0,0,'stand','one|open|flat',{hx:.06}]},cam:['cu','gran',{d:4.4,push:.16}]}],
[[10,0],{s:'road',flash:1,fn:(u,t)=>{const z=-11+u*4.6;[['bro',0,1.6,99],['f0',-1.9,0,90],['f4',1.9,.2,88],['f5',-1,-2.4,85],['f7',1.1,-2.6,80]].forEach(([n,x,d,p])=>{place(n,[x,z+d,'run','joy'],u,t);bat(n,p-u*8)});place('kid',[0,z-5,'run','neu|open|flat'],u,t)},cam:{p:[.6,2,6.2],l:[0,2,-7],f:50},sh:.06}],
[[10,6],{s:'road',fn:(u,t)=>{place('bro',[0,0,'run','ang|open|grin'],u,t);bat('bro',100-u*9);FX.speed(t,0,0,0)},cam:['fs','bro',{d:9.4,a:-.3}],sh:.07}],
[[11,0],{s:'road',fn:(u,t)=>{const c=wt(11,4),p=t<wt(11,2)-.05?100:t<wt(11,3)-.05?60:10;fall('bro',0,0,c+.05,t,u,'run',p>60?'ang|open|grin':p>10?'worry':'scared');if(t<c+.12)X.gauge('bro',t>c-.08?0:p,{red:p<60,big:1,pop:t-(p==100?wt(11):p==60?wt(11,2):wt(11,3))})},cam:['fs',[0,0,0],{d:9.6,ly:2.1}],sh:.05}],
[[12,0],{s:'road',e:'sunset',fn:(u,t)=>{[['f0',-1.8,1],['f4',1.7,.4],['f5',-.5,-2],['f7',1.2,-3],['f1',-1.6,-4.4]].forEach(([n,x,z],i)=>fall(n,x,z,wt(12,1)+i*.16,t,u,'run','worry',{yaw:0}))},cam:['ws',[0,0,-1],{d:13,h:4,ly:1.1,f:44}]}],
[[13,0],{s:'road',e:'sunset',gray:(u,t)=>S(t,wt(13,4),wt(13,4)+.3),c:{kid:[0,0,'stand','ang|open|flat']},fn:(u,t)=>{bat('kid',6,{red:1})},cam:['ms','kid',{d:6.4}]}],
[[13,5],{s:'road',e:'sunset',gray:1,fn:(u,t)=>{place('kid',[0,0,'stand',t>wt(13,9)-.05?'neu|half|flat':t>wt(13,7)-.05?'neu|open|flat':'neu|open|flat'],u,t);const w=t>wt(13,9)-.05?['BRAIN: OFF',9]:t>wt(13,7)-.05?['ARMS: OFF',7]:['MOUTH: OFF',5];tag('kid',w[0],'white',{pop:t-wt(13,w[1])+.05,z:92})},cam:['cu','kid',{d:5.4}]}],
[[14,0],{s:'road',e:'sunset',gray:1,fn:(u,t)=>{const a=S(t,wt(14,4),wt(14,5)+.2),b=S(t,wt(14,8),wt(14,9)+.2);const z=-1+a*.7+b*.7;place('kid',[0,z,'stand','neu|half|flat',{lf:.55*sin(a*PI),rf:.55*sin(b*PI),hz:.06*(a-b)}],u,t);bat('kid',1,{red:1});place('f0',[-2,-2.6,'dead','ko',{y:.3}],u,t);place('bro',[2.2,-4,'dead','ko',{y:.35,yaw:.6}],u,t)},cam:['fs',[0,0,-.2],{d:8.6,ly:1.5,h:0}]}],
[[15,0],{s:'road',gray:1,fn:(u,t)=>{place('kid',[0,-1+u*.3,'stand','neu|half|flat',{lf:.4*sin(t*3),rf:-.4*sin(t*3)}],u,t);const d=Math.min(6,1+Math.floor(u*4.2));tag([0,5.0,-1],'DAY '+d,'white',{z:150,pop:(u*4.2%1)/4.2})},cam:['ws',[0,0,-1],{d:12,h:2,ly:1.9,f:44}]}],
[[16,0],{s:'plaza',nofount:1,fn:(u,t)=>{X.pt(0,1.4,1.2,1,'#ff3f5a',0,5,.2,.05);[-2.5,2.5].forEach(x=>X.pt(x,2.6,.6,1,'#ffffff',0,.25,5.2,.25));X.pt(0,5.0,.6,1,'#23253a',0,5.3,1,.3);tag([0,5.0,.8],'FINISH','white',{z:84});place('kid',[0,mix(-.6,2.2,S(u,0,1.1)),t>wt(16,7)?'cheer':'walk',t>wt(16,7)?'joy':'neu|half|flat'],u,t);FX.confetti(t,0,1,0,60)},cam:['fs',[0,0,.8],{d:10.6,ly:2.2}]}],
[[16,8],{s:'plaza',nofount:1,fn:(u,t)=>{[['f0',-2,0],['f2',.2,-1.4],['f4',2.1,.4],['f5',-.6,2.4],['mayor',1.6,-3],['bro',-2.4,-3.2]].forEach(([n,x,z],i)=>place(n,[x,z,'dead','ko',{y:.32,yaw:i*1.1}],u,t));place('kid',[.4,.7,'cheer',u>1?'worry':'joy'],u,t)},cam:['ws',[0,0,0],{d:13,h:5.4,ly:.9,f:42}],fx:['smoke',0,-2,.4,-1,3,'#d8dce8',2]}],
[[17,0],{s:'plaza',stage:1,sign:{stage:'WIN'},fn:(u,t)=>{place('kid',[0,-5.8,'carry','star',{y:1.2}],u,t);put('batt',0,1.75,-4.95,{k:.5});tag([0,4.15,-5.8],'100% FOREVER','green',{pop:t-wt(17,6)})},cam:['fs',[0,1.2,-5.8],{d:7.6,ly:1.5,h:.4}],fx:['confetti',0,0,1.5,-5]}],
[[18,0],{s:'yard',e:'sunset',fn:(u,t)=>{const h=t>wt(18,4)-.05;place('kid',[-.9,1.4,'carry',h?'sideR':'happy',{hy:h?.75:0,yaw:.1}],u,t);put('batt',-.82,.62,2.3,{k:.5});},cam:['ms','kid',{d:7}]}],
[[19,0],{s:'yard',e:'sunset',fn:(u,t)=>{put('chair',0,0,1);place('gran',[0,1.1,'sit','wor|open|smile',{y:.95,hx:.1}],u,t);X.gauge('gran',3,{red:1,big:1})},cam:['ms',[0,.9,1.1],{d:6.6,ly:1.55,push:.16}]}],
[[20,0],{s:'yard',e:'sunset',flash:1,fn:(u,t)=>{put('chair',.8,0,.8);place('gran',[.8,.9,'sit',u>.5?'up|wide|grin':'shock',{y:.95,yaw:-.3}],u,t);place('kid',[-1.1,1.4,'carry','tearj',{yaw:.7}],u,t);const p=Math.min(100,3+u*110);X.gauge('gran',p,{big:1,red:p<20});FX.burst(u,.8,2.6,1.2,['#4dff7a','#fff','#ffe27a'],40,7,1)},cam:['fs',[0,0,1],{d:8.6,ly:2}],fx:['hearts',0,0,3,1]}],
[[21,0],{s:'court',fn:(u,t)=>{place('gran',[0,1,'dance','joy',{flip:(S(u,.4,1.1))*PI*2,y:sin(PI*S(u,.4,1.1))*2}],u,t);X.gauge('gran',100,{});place('kid',[-2.2,-.4,'stand','shock',{yaw:.5}],u,t)},cam:['fs',[0,.4,1],{d:9.8,ly:2.1}]}],
[[21,6],{s:'court',fn:(u,t)=>{X.pt(0,4.0,1.65,1,'#23253a',0,4.6,.14,.14);[-1,1].forEach(s=>X.pt(s*2.1,4.0,1.65,1,'#e0322f',0,.36,1.6,1.6));place('gran',[0,1.6,'lift','yell',{mute:1,k:1.15}],u,t);place('bro',[-2.3,-.6,'stand','shock',{yaw:.4}],u,t);tag([0,5.4,1.6],'AGE 86','gold',{pop:t-wt(21,6)})},cam:['fs',[0,0,1.4],{d:9.6,ly:2.2}]}],
[[22,0],{s:'road',e:'night',fn:(u,t)=>{const z=-20+u*14;put('car',-1.2,0,z);place('gran',[-1.2,z-.2,'drive','ang|open|grin',{y:1.0}],u,t);FX.speed(t,0,0,-4);FX.smoke(t,-1.2,.3,z-3,14,'#c8d0f0',1.6)},cam:{p:[1.2,1.0,7.5],l:[-.6,1.7,-8],f:48},fl:[0,4,2,0xffe0a0,26],sh:.09}],
[[22,3],{s:'road',e:'night',flash:1,fn:(u,t)=>{const r=(t*3%1)<.5;place('gran',[0,.8,'stand','neu|open|flat',{lean:0,af:-.6,bf:-.6,ao:-.2,bo:-.2}],u,t);place('f0',[-1.9,-.2,'stand','angry',{yaw:.4}],u,t);place('f5',[1.9,-.2,'stand','angry',{yaw:-.4}],u,t);put('car',2.2,0,-5,{ry:.6});X.pt(2.2,2.3,-5,1,r?'#ff3040':'#3f7fff',.6,1,.3,.5);X.gauge('gran',100,{})},cam:['fs',[0,0,.4],{d:8.6,ly:1.9}],fl:[1.5,3.6,3.2,0xff5a6a,16]}],
[[22,8],{s:'road',e:'night',fn:(u,t)=>{place('gran',[0,.8,'stand',u>.35?'one|open|grin':'smug',{af:-.6,bf:-.6,ao:-.2,bo:-.2}],u,t)},cam:['cu','gran',{d:4.6,push:.2}],fl:[1.5,3.2,3,0xffb0a0,10]}]
]};
