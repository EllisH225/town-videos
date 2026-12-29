export const meta={title:'In this town, every balloon comes back with an answer',who:{},nar:[1.03,1.06],hl:'BALLOON TEN YEARS ANSWER NO LOTTERY PONY RED DAD FIVE FIFTEEN TURN AROUND SPELLING HOME FOLLOWED',tail:1.1,music:[[0,'comedy'],[5,'heart'],[12,'none',7],[16,'heart',1]]};
export const L=[
['N',"In this town, if you let go of a balloon, it comes back. Ten years later. {.1} With an answer."],//0
['N',"So everybody ties a question to it."],//1
['N',"My neighbor asked for the winning lottery numbers. He got them. {.15} They were from last week.",.25],//2
['N',"The girl across the street asked for a pony. {.1} It showed up. {.1} She's nineteen now. She lives in an apartment.",.25],//3
['N',"And the mayor asked, am I a good mayor? His balloon came back yesterday. {.2} It just said, no.",.45],//4
['N',"When I was five, my dad got on a boat for work. {.2} And he didn't come home."],//5
['N',"Everybody told my mom to stop waiting."],//6
['N',"I didn't know how to spell yet. So I just wrote, dad, when are you coming home?"],//7
['N',"I tied it to a red balloon. And I let it go.",.3],//8
['N',"When I was eight, I still ran outside every time I saw something red."],//9
['N',"When I was twelve, I stopped.",.35],//10
['N',"Today, I turned fifteen. {.2} I didn't even remember."],//11
['N',"I was taking out the trash, and something bumped me on the head.",.45],//12
['N',"It was red.",.55],//13
['N',"My hands were shaking so hard, I could barely open the note. It was his handwriting."],//14
['N',"Two words.",.6],//15
['N',"Turn around.",1.3],//16
['N',"He'd been lost at sea. No map. No phone. Nothing. {.2} Then one day, a red balloon landed next to him."],//17
['N',"He wrote two words on the back. {.15} Then he grabbed the string, and he followed it."],//18
['N',"It took him ten years to walk home.",.4],//19
['N',"He still has my note. He keeps it in his wallet.",.3],//20
['N',"And every single night, he makes fun of my spelling.",1.2]];//21
export const sfx=[[0,6,'whoosh',.4],[0,12,'pop',.4],[0,-1,'ding',.6,-.1],[1,2,'write',.4],[2,7,'fanfare',.4],[2,-1,'fail',.7,.02],[3,9,'pop',.5],[3,10,'neigh',.9],[3,-1,'neigh',.6,-.2],[3,-1,'thud',.5,0],[4,14,'pop',.4],[4,-1,'thud',.8,0],[4,-1,'scratch',.5,.05],[5,8,'water',.5],[5,8,'horn',.35],[5,-1,'wind',.5,-.5],[7,9,'write',.7],[8,9,'whoosh',.6],[9,7,'runs',.6],[10,4,'heart',.4],[11,2,'pop',.3],[12,5,'thud',.3],[12,8,'boing',.7],[13,0,'sparkle',.6],[14,2,'heart',.6],[16,0,'heart',.8,-.4],[16,-1,'heart',.8,.3],[16,-1,'sparkle',.8,.75],[17,4,'water',.6],[17,16,'sparkle',.6],[18,1,'write',.6],[18,9,'whoosh',.4],[19,4,'steps',.6],[21,4,'cheer',.25],[21,-1,'pop',.5,.1],[21,-1,'sparkle',.5,.3]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,FX,place,crowd,S,sg,mix,wt,le,back,cl,exp,abs,pcat,noteT,T,C}=X;
// one balloon with its note; extra ones are drawn as simple shapes
const bal=(x,y,z,txt,o={})=>{const g=put('balloon',x,y+.12*sin((o.t||0)*2),z,{k:o.k||1,rz:o.rz??.05*sin((o.t||0)*1.7),ry:o.ry||0}),L=o.L||1.0;g.st.scale.y=L/2;g.st.position.y=-.75-L/2;g.n.position.y=-1.0-L;g.n.scale.setScalar(1.15);g.n.visible=txt!=null;if(txt!=null)noteT(g,txt);return g};
const mini=(x,y,z,c,k=1)=>X.mb(x,y,z,c,k);
const CC=['#ff5c6a','#3f9ff0','#ffc42e','#4fc96a','#a86af0','#ff8f3a'];
const sea=(t,c1='#2f8fe0',c2='#49a8f0')=>{X.pt(0,-.3,-60,1,c1,0,300,.5,200);for(let i=0;i<46;i++)X.pt((rnd(i)-.5)*60,.02+.12*sin(t*2+i),-44+rnd(i+3)*52,1,c2,0,3.4,.12,.5)};
const boat=(x,z,t,k=1)=>{const y=.18*sin(t*1.8);put('boat',x,-.35+y,z,{k,rz:.05*sin(t*1.5)});return y};
const sand=(x,z)=>{X.pt(x,.1,z,1,'#f5dc9a',0,9,.6,7);X.pt(x+2.6,2.6,z-1.4,1,'#8a5a34',0,.4,5,.4);for(let k=0;k<6;k++){const a=k*1.05;X.pt(x+2.6+cos(a)*1.1,5.1-.2*(k%2),z-1.4+sin(a)*1.1,1,'#46b84e',0,1.7,.2,.7)}};
const big={k:1.0},wee={k:.72};
const Q='DAD, WEN\nAR YOO\nCUMING HOAM';
return[
[[0,0],{s:'yard',fn:(u,t)=>{const c=wt(0,6)-.05,q=Math.max(0,t-c);place('maya',[0,1.6,q>0?'wave':'stand','joy',{bf:q>0?2.7:1.5,hx:-.25*S(q,0,.4)}],u,t);bal(-.5+.4*q,2.9+q*2.6+q*q,2.0,'?',{t});for(let i=0;i<9;i++)mini((rnd(i)-.5)*9,3+rnd(i+4)*4+t*1.6,-5-rnd(i+2)*6,CC[i%6])},cam:['fs',[0,.3,1.5],{d:10,ly:2.2}]}],
[[0,10],{s:'plaza',nofount:1,fn:(u,t)=>{for(let i=0;i<22;i++)mini((rnd(i)-.5)*13,mix(12+rnd(i+4)*4,3.2+rnd(i+4)*4.6,S(u,0,1.3)),-7+rnd(i+2)*7,CC[i%6]);crowd(5,0,1.4,7,'cheer','joy',{yaw:PI},t,u);if(t>wt(0,13)-.1)tag([0,7.6,0],'10 YEARS LATER','gold',{pop:t-wt(0,13)+.1,z:96})},cam:['ws',[0,0,0],{d:13,h:.6,ly:3.0,f:48}]}],
[[0,15],{s:'yard',fn:(u,t)=>{place('f0',[0,1.4,'cheer','star'],u,t);bal(1.0,4.3-S(u,0,.5)*.6,2.0,'YES!',{t})},cam:['ms','f0',{d:8,dx:.25}]}],
[[1,0],{s:'plaza',nofount:1,fn:(u,t)=>{[['f2',-1.7],['f7',1.5]].forEach(([n,x],i)=>place(n,[x,.6,'hold','happy'],u,t));bal(0,4.1,1.2,'WHY?',{t,k:1.1});mini(-1.7,4.4,1.5,'#3f9ff0');mini(1.6,4.5,1.5,'#4fc96a')},cam:['fs',[0,.2,.9],{d:9.4,ly:2.1}]}],
[[2,0],{s:'yard',fn:(u,t)=>{place('f3',[-.6,1.5,'talk','star',{yaw:.15}],u,t);bal(1.1,3.5,2,'LOTTERY\nNUMBERS?',{t})},cam:['fs',[.1,0,1.6],{d:8.6,ly:2}]}],
[[2,7],{s:'yard',fn:(u,t)=>{place('f3',[-.3,1.5,'cheer','joy'],u,t);bal(1.3,3.7,2,'4 8 15\n16 23',{t});FX.bills(t,0,0,1,60,8)},cam:['fs',[.1,0,1.6],{d:8.6,ly:2}]}],
[[2,10],{s:'home',fn:(u,t)=>{place('f3',[0,.6,'hold','neu|half|flat',{hx:.15}],u,t);put('note',0,1.75,1.75,{rx:-.3,k:.5});noteT(PR.note,'LAST\nWEEK');},cam:['ms','f3',{d:6.6,push:.14}]}],
[[3,0],{s:'yard',fn:(u,t)=>{place('f4',[-.3,1.6,'cheer','joy',{k:.6,hair:'long'}],u,t);bal(.75,2.5,1.9,'PONY?',{t,k:.85})},cam:['fs',[0,0,1.6],{d:6.8,ly:1.5}]}],
[[3,8],{s:'home',fn:(u,t)=>{pcat('pony',[1.0,0,-.2],{yaw:-.45,t,hx:.1*sin(t*3)});place('f4',[-1.5,.8,'stand',u>.5?'neu|half|flat':'shock',{hair:'long',yaw:.4}],u,t);bal(.4,5.1,-.2,null,{t,k:.8})},cam:['fs',[0,0,.2],{d:9.8,ly:2.2}]}],
[[3,11],{s:'home',fn:(u,t)=>{pcat('pony',[.75,0,.0],{yaw:-.3,t,hx:.25+.1*sin(t*5)});place('f4',[-1.1,1.1,'stand','neu|half|flat',{hair:'long',yaw:.05}],u,t);if(t>wt(3,15)-.05)for(let i=0;i<16;i++){const q=u*2.2;X.pt(1.6+(rnd(i)-.5)*2.6,1.2+rnd(i+3)*2*Math.max(0,1-q*.5),1+(rnd(i+6)-.5)*2,.35,['#e0524a','#ffffff','#c98a4a'][i%3],t*6+i)}tag('f4','AGE 19','white',{pop:t-wt(3,12),z:84})},cam:['fs',[-.2,0,.6],{d:8.6,ly:1.9}]}],
[[4,0],{s:'plaza',stage:1,sign:{stage:'MAYOR'},fn:(u,t)=>{place('mayor',[-.5,-5.8,'proud','smug',{y:1.2}],u,t);bal(1.15,4.7,-5.2,'AM I A\nGOOD\nMAYOR?',{t})},cam:['fs',[.2,1.2,-5.6],{d:8.6,ly:1.7,h:.5}]}],
[[4,9],{s:'office',sign:{office:'MAYOR'},fn:(u,t)=>{const o=t>wt(4,17)-.12;place('mayor',[-.85,-3.6,'stand',o?'wor|open|frown':'star',{y:.7}],u,t);if(!o)bal(1.15,4.6-S(u,0,.8)*.7,-2.6,'...',{t})
else{put('note',.6,3.45,-1.7,{k:.46*back(sg(t,wt(4,17)-.12,wt(4,17)+.06))});noteT(PR.note,'NO.')}},cam:['ms',[0,1,-3],{d:7,ly:1.9}]}],
[[5,0],{s:'sea',e:'sunset',fn:(u,t)=>{sea(t,'#c8705a','#e88a68');const y=boat(-1.4+u*.5,-5,t);place('dad',[-2.3+u*.5,-5,'wave','happy',{y:.85+y}],u,t);place('kid',[1.6,1.2,'wave','happy',{k:.62,yaw:PI+.35,y:.55}],u,t);place('mom',[2.9,.9,'wave','happy',{yaw:PI+.35,y:.55}],u,t);X.pt(2.3,.25,1.4,1,'#9a5a34',0,4,.5,3)},cam:{p:[1.6,2.6,8.4],l:[.6,2.2,-4],f:46}}],
[[5,12],{s:'sea',e:'dread',fn:(u,t)=>{sea(t,'#141a48','#232c6a');place('kid',[-.2,1.6,'stand','sad',{k:.62,yaw:PI,y:.55}],u,t);X.pt(-.2,.25,1.7,1,'#5a3a2a',0,4,.5,3)},cam:{p:[.2,2.3,8.2],l:[-.2,1.9,-4],f:44},fl:[-1,4,5,0xb8c8ff,12]}],
[[6,0],{s:'home',fn:(u,t)=>{X.pt(-1.4,1.88,-1.0,.8,'#ffffff',0,1,.08,1);X.pt(1.4,1.88,-1.0,.8,'#ffffff',0,1,.08,1);place('mom',[1.4,-3.1,'stand','wor|open|smile',{hx:.1}],u,t);put('chair',-1.4,0,-2.9);place('kid',[2.6,1.2,'stand','sad',{k:.62,yaw:PI+.5}],u,t);tag([-1.4,3.6,-2.6],"DAD'S PLATE",'white',{z:66,pop:u-.2,bg:'#3a6fc0'})},cam:['fs',[.2,.3,-1.6],{d:9.4,ly:1.8}]}],
[[7,0],{s:'home',fn:(u,t)=>{place('kid',[0,.9,'hold','neu|down|flat',{k:.62,hx:.3,bf:1.2+.12*sin(t*14)}],u,t);put('note',0,.92,1.75,{rx:-.95,k:.36});noteT(PR.note,u>1.2?'D':' ','#fffbe8','#e0304a',Q)},cam:['fs',[0,0,1],{d:5.6,ly:1.2,h:.9}]}],
[[7,9],{s:'home',fn:(u,t)=>{const s=Q.replace(/\\n/g,'\\n'),n=Math.floor(cl(u/2.0)*Q.length)+1;put('note',0,2.4,1,{k:.62});noteT(PR.note,Q.slice(0,n),'#fffbe8','#e0304a',Q)},cam:{p:[.15,2.15,5.6],l:[0,1.95,1],f:36}}],
[[8,0],{s:'yard',e:'sunset',fn:(u,t)=>{const c=wt(8,9)-.05,q=Math.max(0,t-c);place('kid',[0,1.6,'stand',q>0?'wor|up|smile':'happy',{k:.62,bf:2.6,hx:-.35*S(q,0,.5)}],u,t);bal(-.55+q*.35,2.9+q*2.2+q*q*.6,1.9,Q,{t})},cam:['fs',[0,.2,1.6],{d:8.2,ly:1.9}]}],
[[8,10,.35],{s:'yard',e:'sunset',fn:(u,t)=>{bal(.4+u*.5,9+u*1.6,-2-u*2,Q,{t,k:.9})},cam:{p:[0,2,5],l:[.5,8.6,-3],f:44}}],
[[9,0],{s:'road',fn:(u,t)=>{place('kid',[0,-3+u*2.6,'run','star',{k:.8}],u,t);put('car',3.0,0,-3);tag('kid','AGE 8','white',{pop:u-.1,z:92})},cam:['fs','kid',{d:9}]}],
[[9,8],{s:'yard',fn:(u,t)=>{place('kid',[-.5,1.6,'stand',u>.5?'sad':'star',{k:.8,hy:.35}],u,t);X.mb(1.2,.75+1.7*abs(sin(u*3.4)),2,'#ff3040',1.05,1)},cam:['fs',[.1,0,1.6],{d:7.4,ly:1.7}]}],
[[10,0],{s:'yard',e:'sunset',fn:(u,t)=>{place('kid',[0,1.6,'stand','neu|half|flat',{hx:.12}],u,t);mini(2.0,4.2,-3,'#ff3040');tag('kid','AGE 12','white',{pop:u-.1,z:92})},cam:['ms','kid',{d:7.4}]}],
[[11,0],{s:'home',fn:(u,t)=>{place('kid',[0,.8,'stand','neu|half|flat',{k:1.15}],u,t);tag('kid','AGE 15','white',{pop:t-wt(11,2),z:92})},cam:['ms','kid',{d:6.8}]}],
[[11,4],{s:'home',fn:(u,t)=>{put('cake',0,1.85,-1.6,{k:.9});place('mom',[1.5,-3.2,'stand','wor|open|smile'],u,t);place('kid',[-1.4,.8,'stand','up|open|o',{k:1.15,yaw:PI-.6}],u,t)},cam:['fs',[0,.6,-1.4],{d:9,ly:1.8}]}],
[[12,0],{s:'yard',fn:(u,t)=>{const c=wt(12,8),q=t-c;X.pt(.95,1.1,2.2,1,'#2a2f45',.1*sin(t*5),1,1.2,1);const by=q<0?mix(6.5,3.25,cl((u)/(c-wt(12)+.1))):3.25+.7*abs(sin(Math.min(q*4,PI)));place('kid',[0,1.6,'stand',q>0?'up|up|o':'neu|half|flat',{k:1.15,af:.5,hx:q>0?-.2:.05,sq:q>0?1-.12*exp(-q*9):1}],u,t);if(t>c-.6)bal(.1,by+.75,1.9,null,{t})},cam:['fs',[.2,0,1.8],{d:8.8,ly:2.1}]}],
[[13,0],{s:'yard',fn:(u,t)=>{bal(.25,3.9,1.9,'?',{t,k:.95,L:.6});place('kid',[-1.0,2.2,'stand','neu|open|flat',{k:1.15,yaw:PI-.5,hx:-.2}],u,t)},cam:['fs',[0,1.2,1.9],{d:6.8,ly:1.6,h:0,push:.16}],flash:1}],
[[14,0],{s:'yard',fn:(u,t)=>{place('kid',[0,1.6,'hold','wor|wide|flat',{k:1.15,hx:.2,af:1.25+.04*sin(t*46),bf:1.25+.04*sin(t*46+1)}],u,t);put('note',.02*sin(t*44),1.35,2.75,{rx:-.7,k:.4});noteT(PR.note,' ')},cam:['ms','kid',{d:6.4}]}],
[[14,13],{s:'yard',fn:(u,t)=>{place('kid',[0,1.6,'hold','wor|tear|flat',{k:1.15,hx:.15}],u,t)},cam:['cu','kid',{d:4.7,push:.14}]}],
[[15,0],{s:'yard',fn:(u,t)=>{put('note',.015*sin(t*40),2.5,2,{k:.62});noteT(PR.note,' ')},cam:{p:[.1,2.4,6.4],l:[0,2.15,2],f:36}}],
[[16,0],{s:'yard',fn:(u,t)=>{const w=t>wt(16,1)-.05?'TURN\nAROUND':'TURN';put('note',.015*sin(t*40),2.5,2,{k:.62});noteT(PR.note,w,'#fffbe8','#23408a')},cam:{p:[.1,2.4,6.2],l:[0,2.15,2],f:36}}],
[[16,1,.62],{s:'yard',e:'sunset',fn:(u,t)=>{const k=S(u,.15,.7);place('kid',[-1.25,3.0,'stand','wor|tear|o',{k:1.0,yaw:PI*k}],u,t);place('dad',[.75,-2.6,'stand','wor|tear|smile',{suit:1}],u,t);bal(1.6,4.6,-3.2,null,{t})},cam:{p:[-1.5,2.3,9.6],l:[.1,2.0,-3],f:36}}],
[[17,0],{s:'sea',e:'dread',fn:(u,t)=>{sea(t,'#141a48','#26307a');const y=boat(.4,-3.2,t,1);place('dad',[-.6,-3.1,'panic','scared',{y:.85+y,suit:1,rz:.05*sin(t*1.5)}],u,t);FX.snow(t,0,0,-2)},cam:{p:[.6,2.6,7.4],l:[.1,2.7,-3],f:46},fl:[1.5,5,2,0xb8c8ff,20],sh:.08}],
[[17,5],{s:'sea',fn:(u,t)=>{sea(t);sand(0,-2);place('dad',[-.6,-1.4,'sit','sad',{y:.95,suit:1}],u,t);const w=t>wt(17,9)-.05?'NOTHING':t>wt(17,7)-.05?'NO PHONE':'NO MAP';tag('dad',w,'white',{z:84,pop:t-wt(17,w=='NO MAP'?5:w=='NO PHONE'?7:9)+.05,up:.1})},cam:['fs',[0,.3,-1.8],{d:10,ly:2.2}]}],
[[17,10],{s:'sea',fn:(u,t)=>{sea(t);sand(0,-2);place('dad',[-.6,-1.4,'sit',u>1.1?'shock':'sad',{y:.95,suit:1,hy:.5*S(u,.8,1.1)}],u,t);bal(1.0,mix(8,3.7,S(u,0,1.4)),-.8,Q,{t})},cam:['fs',[0,.3,-1.6],{d:9.2,ly:2.2}]}],
[[18,0],{s:'sea',fn:(u,t)=>{sea(t);sand(0,-2);place('dad',[-.5,-1,'hold','wor|tear|smile',{y:.4,suit:1,hx:.15,af:1.25+.12*sin(t*15)}],u,t);put('note',-.45,1.95,.25,{rx:-.4,k:.5,ry:.0});if(t>wt(18,2))noteT(PR.note,t>wt(18,3)+.25?'TURN\nAROUND':'TURN','#fffbe8','#23408a');else noteT(PR.note,' ','#fffbe8')},cam:['ms','dad',{d:6.6}]}],
[[18,7],{s:'border',fn:(u,t)=>{const z=-4+u*1.6;place('dad',[0,z,'walk','ang|open|smile',{suit:1,bf:2.5}],u,t);bal(-1.0,4.9,z+1.1,Q,{t,rz:-.25})},cam:['fs','dad',{d:10.4,ly:2.4}]}],
[[19,0],{s:'border',e:'sunset',fn:(u,t)=>{const z=-14-u*2.2;const E=u%1.0;place('dad',[0,z,'walk','neu|open|flat',{suit:1,bf:2.5,yaw:PI}],u,t);bal(-.9,4.9,z-1,null,{t});FX.snow(t,0,0,z);const y=Math.min(10,1+Math.floor(u/2.0*10));tag([0,6.8,z],'YEAR '+y,'gold',{z:130})},cam:{p:[.6,2.6,-4],l:[0,2.6,-20],f:46}}],
[[19,5],{s:'yard',e:'sunset',fn:(u,t)=>{const k=S(u,0,.45);place('dad',[mix(1.8,.55,k),1.2,'hug','wor|tear|smile',{suit:1,yaw:-.55,hx:.25}],u,t);place('kid',[mix(-1.8,-.6,k),1.5,'hug','wor|shut|smile',{k:1.05,yaw:.7}],u,t)},cam:['fs',[0,0,1.4],{d:8,ly:1.9,push:.12}],fx:['hearts',0,0,2.8,1.4]}],
[[20,0],{s:'home',fn:(u,t)=>{place('dad',[0,.5,'hold','happy',{hx:.1}],u,t);put('note',0,1.75,1.75,{rx:-.3,k:.56});noteT(PR.note,Q,'#f3e6c0','#e0304a')},cam:['ms','dad',{d:6.8}]}],
[[21,0],{s:'home',fn:(u,t)=>{place('dad',[-.2,-3.1,'point','laugh',{hz:.08*sin(t*10)}],u,t);place('mom',[-2.0,-3.1,'stand','laugh',{hz:.07*sin(t*9)}],u,t);place('kid',[1.7,-3.1,'stand','neu|half|flat',{k:1.1}],u,t);[-2,-.2,1.6].forEach(x=>X.pt(x,1.88,-1.1,.8,'#ffffff',0,1,.08,1));put('note',-.9,2.7,-1.5,{k:.42,rz:.06*sin(t*6)});noteT(PR.note,Q,'#f3e6c0','#e0304a')},cam:['fs',[-.1,.5,-2.4],{d:9.2,ly:2.0}]}],
[[21,8],{s:'home',fn:(u,t)=>{place('kid',[0,.8,'stand',u>.9?'proud':'neu|half|flat',{k:1.1}],u,t);tag('kid',u>.35?'"HOAM"':' ','gold',{pop:u-.35,z:120})},cam:['cu','kid',{d:4.8,push:.12}]}]
]};
