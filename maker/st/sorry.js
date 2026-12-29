export const meta={title:'In this town, saying sorry costs $100',who:{},nar:[1.12,1.1],hl:'SORRY HUNDRED DOLLARS NOBODY NICE BONUS TOOTH BRITISH NINE MINUTES CAKE FORTY LEO SIX MONTHS ZERO HALF BROKE MAYOR BOAT FIFTY',tail:1.0,music:[[0,'comedy'],[14,'heart'],[17,'comedy'],[20,'none',9],[21,'heart',4],[25,'none'],[26,'party'],[31,'comedy']]};
export const L=[
['N',"In this town, saying sorry costs one hundred dollars. {.15} Every single time."],//0
['N',"So nobody ever says it."],//1
['N',"A guy drove over my bike. {.15} He got out, he looked at it, and he said,"],//2
['Y',"Nice bike.",.3],//3
['N',"My dentist pulled out the wrong tooth. {.1} He said,"],//4
['D',"Bonus tooth.",.3],//5
['N',"Then a British family moved in next door."],//6
['B',"Oh, sorry! {.1} Sorry! {.1} So sorry! {.1} Sorry!"],//7
['N',"They were broke in nine minutes.",.35],//8
['N',"I'm twelve. And I only have one best friend. {.1} Leo."],//9
['N',"On his birthday, I sat on his cake. {.2} By accident.",.35],//10
['N',"He just looked at me. He was waiting for me to say it."],//11
['N',"But I only had forty dollars."],//12
['N',"So I didn't say anything.",.4],//13
['N',"He went home. {.2} And he stopped talking to me."],//14
['N',"He ate lunch alone. I ate lunch alone. {.15} Same table.",.35],//15
['N',"So I got a job."],//16
['N',"I washed cars. I walked dogs. {.1} I walked the mayor.",.2],//17
['N',"It took me six months. {.15} One hundred dollars."],//18
['N',"I ran to his house as fast as I could."],//19
['N',"I knocked. He opened the door. {.35} And he was holding a hundred dollars too.",.5],//20
['N',"He'd been saving up. Because he never should have stopped talking to me."],//21
['N',"And we both said it. At the exact same time.",.15],//22
['K',"I'm sorry.",.5],//23
['N',"Now we had zero dollars. {.15} And half a cake."],//24
['N',"It was the best day of my life.",.35],//25
['N',"But the whole street was watching."],//26
['N',"The guy who drove over my bike said it. The dentist said it. {.1} Then everybody said it."],//27
['N',"By midnight, the entire town was broke. {.2} And nobody cared.",.35],//28
['N',"Nobody knows where all that money goes."],//29
['N',"But the mayor just bought his second boat. {.2} I asked him about it."],//30
['D',"Sorry. {.35} Not sorry.",.3],//31
['N',"That's fifty dollars.",1.0]];//32
export const sfx=[[0,4,'cash',.5],[0,6,'coin',.4],[0,-1,'cash',.6,0],[2,3,'crash',.7],[3,0,'bark',.2],[4,3,'pop',.7],[5,-1,'ding',.6,0],[6,4,'truck',.4],[7,1,'uncoin',.6],[7,2,'uncoin',.6],[7,4,'uncoin',.6],[7,5,'uncoin',.7],[8,-1,'fail',.7,0],[9,-1,'pop',.5,-.1],[10,3,'splat',.9,.02],[10,-1,'scratch',.5,.05],[11,3,'tick',.5],[11,8,'tick',.5],[12,4,'coin',.5],[13,3,'tick',.5],[14,1,'steps',.6],[14,2,'door',.6],[15,8,'fail',.5],[16,4,'pop',.5],[17,1,'water',.6],[17,4,'bark',.7],[17,7,'boing',.6],[17,-1,'bark',.5,0],[18,2,'coin',.4],[18,4,'coin',.4],[18,6,'cash',.7],[19,1,'runs',.7],[20,1,'knock',.9,-.05],[20,3,'door',.6],[20,8,'sparkle',.6],[23,1,'uncoin',.8,.1],[23,1,'uncoin',.8,.3],[23,-1,'heart',.6,.3],[24,1,'pop',.4],[24,-1,'splat',.4,-.1],[26,1,'pop',.3],[27,7,'uncoin',.6],[27,11,'uncoin',.6],[27,14,'uncoin',.6],[27,14,'cheer',.5],[28,4,'cheer',.4],[29,2,'whoosh',.4],[30,6,'horn',.6],[30,6,'water',.5],[31,0,'uncoin',.6,.1],[31,-1,'scratch',.5,0],[32,1,'cash',.8]];
export const SH=X=>{const{sin,cos,PI,rnd,put,PR,tag,gauge,FX,place,crowd,S,sg,mix,wt,le,back,cl,exp,abs,pcat,noteT}=X;
const fee=(w,p,t,at,o={})=>{const q=t-at;if(q>=0&&q<(o.life||1.3))tag([p[0],p[1]+q*.9,p[2]],o.s||'-$100',o.c||'red',{pop:q,z:o.z||120})};
const cash=(x,y,z,n=5,k=1)=>{for(let i=0;i<n;i++)X.pt(x+(i-(n-1)/2)*.12*k,y+.05*(i%2),z+i*.012,k,i%2?'#5fd97a':'#46c065',0,.34,.62,.03)};
const wave=t=>{X.pt(0,-.3,-60,1,'#2f8fe0',0,300,.5,200);for(let i=0;i<46;i++)X.pt((rnd(i)-.5)*60,.02+.12*sin(t*2+i),-44+rnd(i+3)*52,1,'#49a8f0',0,3.4,.12,.5)};
const table=(z=1.9)=>{X.pt(0,1.35,z,1,'#c9854a',0,6,.18,1.7);X.pt(-2.6,.65,z,1,'#9a5f34',0,.2,1.3,.2);X.pt(2.6,.65,z,1,'#9a5f34',0,.2,1.3,.2)};
return[
[[0,0],{s:'road',fn:(u,t)=>{place('f0',[-.95,2.2,'stand','wor|open|o',{yaw:.3}],u,t);place('f4',[1.0,2.2,'stand','neu|half|flat',{yaw:-.3}],u,t);fee('f0',[-.3,4.35,2.4],t,wt(0,6)-.1,{life:2,z:150})},cam:['fs',[0,.3,2.2],{d:8.4,ly:2.0}]}],
[[0,8],{s:'office',sign:{office:'$100'},fn:(u,t)=>{place('mayor',[0,-3.6,'point','smug',{y:.7}],u,t);FX.coins((u*1.1)%1.2,0,3,-2)},cam:['ms',[0,1,-3],{d:7.4,ly:1.9}]}],
[[1,0],{s:'road',fn:(u,t)=>{const f=['side','up','sideR','neu|half|flat'];['f1','f3','f2','f7'].forEach((n,i)=>place(n,[-2.1+i*1.4,2.2+(i%2)*.5,'stand',f[i],{hy:(i%2?1:-1)*.5,hx:i==1?-.3:0}],u,t))},cam:['fs',[0,.2,2.3],{d:9.4,ly:2.0}]}],
[[2,0],{s:'yard',e:'day',fn:(u,t)=>{const k=S(u,0,.42),hit=u>.4;put('bike',-.1,hit?.08:0,2.2,{ry:.3,rz:hit?1.35:0});put('car',mix(9,1.5,k),hit?.35*exp(-u*3):0,1.9,{ry:-PI/2,rz:hit?.05*sin(u*20)*exp(-u*3):0});if(hit)FX.burst(u-.4,0,.8,2.6)},cam:['fs',[.2,0,2],{d:9.6,ly:1.4,h:.8}],sh:.05}],
[[2,6],{s:'yard',fn:(u,t)=>{put('bike',-.9,.08,3.1,{ry:.3,rz:1.35});place('f3',[.6,1.6,'stand','neu|down|flat',{yaw:-.4,hx:.3}],u,t);place('kid',[-1.4,1.0,'stand','shock',{yaw:.5}],u,t);put('car',4.3,0,-.4,{ry:-PI/2})},cam:['fs',[-.2,0,2],{d:8.8,ly:1.7}]}],
[[3,0],{s:'yard',fn:(u,t)=>{place('f3',[0,1.6,'point',(u,t)=>t<le(3)?((t*9|0)%2?'neu|half|t1':'neu|half|flat'):'neu|half|flat',{}],u,t)},cam:['cu','f3',{d:5.0}]}],
[[4,0],{s:'ward',sign:{ecg:'DENTIST'},fn:(u,t)=>{const q=t-wt(4,3)+.05;place('gran',[-1.4,-3.0,'sit','wor|wide|o',{y:1.75}],u,t);place('doc',[1.0,-2.2,'hold','up|open|smile',{yaw:-.5}],u,t);if(q>0)put('tooth',-.15,2.7+Math.min(1,q*4)*.8,-1.1,{k:.8,rz:q*3})},cam:['fs',[-.2,.7,-2.4],{d:8,ly:1.7}]}],
[[5,0],{s:'ward',sign:{ecg:'DENTIST'},fn:(u,t)=>{place('doc',[0,-1.6,'hold',(u,t)=>t<le(5)?((t*9|0)%2?'up|open|t2':'up|open|grin'):'star',{}],u,t);put('tooth',-.4,2.05,-.3,{k:.62,ry:.4*sin(t*3)});tag('doc','+1','gold',{pop:t-wt(5,1)-.15,z:130})},cam:['cu','doc',{d:5.4}]}],
[[6,0],{s:'yard',fn:(u,t)=>{put('truck',2.6,0,-1.8,{ry:-.4});[['f5',-1.6],['f6',-.3],['dad2',1.0]].forEach(([n,x],i)=>place(n,[x,1.8,'wave','happy',{nohat:0}],u,t));put('umb',1.9,2.4,2.1,{});put('mug',-.95,1.55,2.7)},cam:['fs',[-.1,0,1.8],{d:9,ly:1.9}]}],
[[7,0],{s:'road',fn:(u,t)=>{place('dad2',[mix(-1.8,-.3,S(u,0,.4)),2.0,'panic',(t*8|0)%2?'wor|open|t2':'wor|open|o',{yaw:.5}],u,t);place('f3',[1.2,2.0,'stand','neu|wide|flat',{yaw:-.4}],u,t);fee(0,[.1,4.1,2.4],t,wt(7,1),{z:140})},cam:['fs',[0,.2,2],{d:8,ly:1.9}]}],
[[7,2,-.05],{s:'shop',fn:(u,t)=>{place('dad2',[-.6,.6,'panic',(t*8|0)%2?'wor|open|t2':'wor|open|o',{yaw:.4}],u,t);for(let i=0;i<9;i++)X.pt(.7+(rnd(i)-.5)*2,Math.max(.25,3-u*7+rnd(i+2)*2),1.4+rnd(i+5),.5,['#ff5c6a','#3f9ff0','#ffc42e'][i%3],u*5+i);fee(0,[-.3,4.0,1.2],t,wt(7,2),{z:140})},cam:['fs',[0,.2,.6],{d:8,ly:1.9}]}],
[[7,3,-.03],{s:'yard',fn:(u,t)=>{pcat('dog',[1.0,0,2.4],{yaw:-.7,t,k:1.1});place('dad2',[-.6,1.8,'panic',(t*8|0)%2?'wor|open|t2':'wor|open|o',{yaw:.5,hx:.25}],u,t);fee(0,[-.2,4.1,2.4],t,wt(7,4),{z:140})},cam:['fs',[.1,.1,2],{d:8,ly:1.8}]}],
[[7,5,-.05],{s:'road',fn:(u,t)=>{place('dad2',[-.9,2.0,'panic',(t*8|0)%2?'wor|open|t2':'wor|open|o',{yaw:.7}],u,t);const g=1.4;X.pt(g,2.6,2.0,1,'#4a5068',0,.18,5.2,.18);X.pt(g,.2,2.0,1,'#4a5068',0,.5,.4,.5);X.pt(g,5.2,2.0,1,'#fff0b8',0,.6,.6,.6);fee(0,[-.4,4.1,2.4],t,wt(7,5),{z:140})},cam:['fs',[.1,.3,2],{d:8.2,ly:2.0}]}],
[[8,0],{s:'yard',fn:(u,t)=>{[['f5',-1.7],['dad2',0],['f6',1.7]].forEach(([n,x],i)=>place(n,[x,1.8,i==1?'shrug':'stand','neu|half|flat'],u,t));tag([0,4.6,1.8],'$0','red',{pop:t-wt(8,2),z:130})},cam:['fs',[0,.2,1.8],{d:9.4,ly:2.1}]}],
[[9,0],{s:'court',fn:(u,t)=>{const l=t>wt(9,9)-.1;place('kid',[-.75,1.4,l?'point':'stand','happy',{yaw:.25}],u,t);place('leo',[.8,1.4,l?'wave':'stand',l?'joy':'happy',{yaw:-.25}],u,t);tag('leo','LEO','gold',{pop:t-wt(9,9)+.08,z:110})},cam:['fs',[0,0,1.4],{d:8,ly:1.8}]}],
[[10,0],{s:'home',fn:(u,t)=>{const h=wt(10,3)-.06,q=t-h,s=q>=0;if(!s)put('cake',-.2,.75,1.0);X.pt(-.2,.38,1,1,'#b0713c',0,1.5,.75,1.3);place('kid',[-.2,s?1.0:1.0-.2,s?'sit':'stand',s?'shock':'joy',{y:s?.85-.3*Math.min(1,q*9):mix(1.6,1.2,cl(u*2)),k:.95}],u,t);if(s){for(let i=0;i<26;i++){const a=i/26*6.28,r=.5+Math.min(1,q*5)*(.5+rnd(i)*.6);X.pt(-.2+cos(a)*r,Math.max(.12,.75+rnd(i+2)*2.2*q*2-6*q*q),1+sin(a)*r,.2+rnd(i)*.12,i%3?'#ffb3d4':'#ffffff',i)}}place('leo',[1.55,.3,'stand',s?'neu|wide|flat':'star',{yaw:-.5}],u,t)},cam:['fs',[.3,.1,.9],{d:8.6,ly:1.7}]}],
[[10,8,-.05],{s:'home',fn:(u,t)=>{place('kid',[0,.8,'sit','teeth',{y:.55}],u,t);X.pt(0,.35,.8,1,'#b0713c',0,1.5,.7,1.3);for(let i=0;i<16;i++)X.pt((rnd(i)-.5)*1.5,.75+rnd(i+4)*.1,.9+rnd(i+2)*.7,.22,i%3?'#ffb3d4':'#ffffff',i)},cam:['ms','kid',{d:6.2}]}],
[[11,0],{s:'home',fn:(u,t)=>{place('leo',[0,.8,'stand','wor|open|flat'],u,t)},cam:['cu','leo',{d:5.2,push:.12}]}],
[[11,5],{s:'home',fn:(u,t)=>{place('kid',[-.9,.8,'stand','wor|side|flat',{yaw:.25}],u,t);place('leo',[.95,.8,'stand','wor|open|flat',{yaw:-.5}],u,t);tag('leo','...','white',{pop:u-.15,z:130})},cam:['fs',[0,0,.8],{d:8,ly:1.8}]}],
[[12,0],{s:'home',fn:(u,t)=>{place('kid',[0,.8,'hold','wor|down|flat',{hx:.3}],u,t);cash(0,1.32,1.75,4,.75);tag('kid','$40','green',{pop:t-wt(12,4),z:130})},cam:['ms','kid',{d:6.6}]}],
[[13,0],{s:'home',fn:(u,t)=>{place('kid',[0,.8,'stand','wor|side|flat',{hy:-.4}],u,t)},cam:['cu','kid',{d:4.9,push:.14}]}],
[[14,0],{s:'road',e:'sunset',fn:(u,t)=>{const z=1-u*1.9;place('leo',[.5,z,'walk','sad',{yaw:PI,hx:.2}],u,t);place('kid',[-1.0,3.6,'stand','sad',{yaw:PI-.2}],u,t)},cam:{p:[-.3,2.5,9],l:[0,1.8,0],f:40}}],
[[14,4],{s:'class',sign:{class:'MATH'},fn:(u,t)=>{place('kid',[-.9,1.2,'wave','wor|open|smile',{yaw:.5}],u,t);place('leo',[1.1,1.2,'stand','ang|shut|flat',{yaw:1.1}],u,t)},cam:['fs',[.1,0,1.2],{d:8,ly:1.8}]}],
[[15,0],{s:'class',sign:{class:'LUNCH'},fn:(u,t)=>{table();const b=t>wt(15,8)-.08;if(!b){const L=t<wt(15,4)-.05;place(L?'leo':'kid',[0,.6,'sit','sad',{y:.6}],u,t);put('toast',0,1.55,1.9,{k:.6});return{p:[0,2.4,6.6],l:[0,2.1,.6],f:34}}place('leo',[-1.0,.6,'sit','side',{y:.6}],u,t);place('kid',[1.0,.6,'sit','sideR',{y:.6}],u,t);put('toast',-1,1.55,1.9,{k:.6});return{p:[0,2.5,8.4],l:[0,2.0,.6],f:42}}}],
[[16,0],{s:'plaza',nofount:1,fn:(u,t)=>{place('kid',[0,.8,'proud','ang|open|smile'],u,t);put('note',0,1.55,1.55,{k:.42});noteT(PR.note,'HIRE\nME')},cam:['ms','kid',{d:7}]}],
[[17,0],{s:'road',fn:(u,t)=>{put('car',.6,0,0,{ry:.6});place('kid',[-1.2,2.4,'cheer','happy',{yaw:PI-.7,k:1}],u,t);for(let i=0;i<22;i++)X.pt(.2+(rnd(i)-.5)*3.6,1.0+rnd(i+3)*1.4+.1*sin(t*3+i),.6+rnd(i+5)*2,.2+.2*rnd(i+1),i%3?'#ffffff':'#c9ecff',i+t)},cam:['fs',[0,0,1],{d:9.4,ly:1.5}]}],
[[17,3],{s:'road',fn:(u,t)=>{const z=1+u*.8;['sheep','dog','cat'].forEach((n,i)=>{pcat(n,[-1.3+i*1.3,0,z+2.4-(i==1?.4:0)],{w:t*11+i,t});X.rope(i,[.2,1.7,z+.5],[-1.3+i*1.3,1.3,z+2.6])});place('kid',[0,z,'walk','happy',{bf:.8}],u,t)},cam:['fs','kid',{d:13.4,h:.6,ly:1.3}]}],
[[17,6,-.05],{s:'road',fn:(u,t)=>{const z=1+u*.7;place('mayor',[.7,z+2.4,'kneel','joy',{af:1.5,bf:1.5,hx:-.25,hz:.1*sin(t*12)}],u,t);X.rope(0,[-.5,1.7,z+.5],[.7,1.9,z+2.2]);place('kid',[-.9,z,'walk','neu|half|flat',{bf:.8}],u,t)},cam:['fs',[0,.1,2.6],{d:8.6,ly:1.5}]}],
[[18,0],{s:'bed',fn:(u,t)=>{const v=Math.min(100,40+Math.floor(S(u,0,wt(18,7)-wt(18)+.3)*60));place('kid',[0,1.2,'hold',v>=100?'star':'neu|down|smile',{hx:.15}],u,t);cash(0,1.32,2.15,Math.min(9,2+(v/12|0)),.75);tag('kid','$'+v,v>=100?'gold':'green',{z:v>=100?150:120})},cam:['ms','kid',{d:7}]}],
[[19,0],{s:'road',e:'sunset',fn:(u,t)=>{place('kid',[0,-4+u*3.2,'run','ang|open|flat'],u,t);cash(-.62,1.6,-3.4+u*3.2,3,.6)},cam:['fs','kid',{d:8.6}],fx:['speed',0,0,0,0]}],
[[20,0],{s:'yard',e:'sunset',fn:(u,t)=>{place('kid',[-.4,-4.2,'knock','wor|open|flat',{yaw:PI}],u,t);X.pt(-.4,0,0,0,'#fff')},cam:{p:[1.0,2.8,2.2],l:[-.2,2.2,-6],f:42}}],
[[20,2],{s:'yard',e:'sunset',fn:(u,t)=>{const h=t>wt(20,7)-.05;place('leo',[0,1.0,h?'hold':'stand',h?'wor|open|smile':'neu|open|flat'],u,t);if(h)cash(0,1.35,1.95,6,.75)},cam:['ms','leo',{d:7.4,push:.2}]}],
[[20,9],{s:'yard',e:'sunset',fn:(u,t)=>{place('leo',[.95,1.4,'hold','wor|open|smile',{yaw:-.6}],u,t);place('kid',[-.95,1.4,'hold','shock',{yaw:.6}],u,t);cash(-.42,1.3,2.2,6,.6);cash(.42,1.3,2.2,6,.6);tag('kid','$100','green',{pop:u-.1,z:96});tag('leo','$100','green',{pop:u-.25,z:96})},cam:['fs',[0,0,1.5],{d:8.2,ly:1.9}]}],
[[21,0],{s:'bed',e:'inN',fn:(u,t)=>{place('leo',[0,1.0,'hold','sad',{hx:.2}],u,t);put('cup',0,.95,1.9,{k:.42});for(let i=0;i<4;i++)X.pt((i-1.5)*.1,1.5,1.9,1,'#5fd97a',0,.09,.36,.04)},cam:['ms','leo',{d:6.8}],fl:[1.5,4,4,0xffd0a0,12]}],
[[21,4],{s:'yard',e:'sunset',fn:(u,t)=>{place('leo',[0,1.0,'stand','wor|tear|flat',{hx:.05}],u,t)},cam:['cu','leo',{d:5,push:.14}]}],
[[22,0],{s:'yard',e:'sunset',fn:(u,t)=>{place('leo',[.95,1.4,'stand','wor|open|smile',{yaw:-.9}],u,t);place('kid',[-.95,1.4,'stand','wor|open|smile',{yaw:.9}],u,t)},cam:['fs',[0,0,1.5],{d:7.6,ly:1.9,push:.2}]}],
[[23,0,-.05],{s:'yard',e:'sunset',fn:(u,t)=>{const a=t<le(23)?((t*9|0)%2?'wor|tear|t2':'wor|tear|smile'):'wor|shut|smile',k=S(t,le(23)+.05,le(23)+.4);place('leo',[mix(.95,.55,k),1.4,k>.1?'hug':'stand',a,{yaw:-.9}],u,t);place('kid',[mix(-.95,-.55,k),1.4,k>.1?'hug':'stand',a,{yaw:.9}],u,t);fee(0,[-.8,4.7,1.6],t,wt(23,1),{z:110,life:1.6});fee(0,[.8,4.0,1.6],t,wt(23,1)+.2,{z:110,life:1.6})},cam:['fs',[0,.2,1.5],{d:7.6,ly:1.95}],fx:['hearts',.8,0,3,1.6]}],
[[24,0],{s:'yard',e:'sunset',fn:(u,t)=>{const c=t>wt(24,4)-.05;['kid','leo'].forEach((n,i)=>{place(n,[i?.85:-.85,1.4,'sit',c?'joy':'happy',{y:.55,yaw:i?-.2:.2}],u,t);tag(n,'$0','red',{pop:u-.2-i*.1,z:100})});X.pt(0,.3,1.3,1,'#9a5f34',0,3.8,.55,1.1);if(c){put('cake',0,.6,2.3,{k:.7});for(let i=0;i<10;i++)X.pt(.35+rnd(i)*.4,.7+rnd(i+2)*.35,2.4+rnd(i+4)*.4,.26,i%3?'#ffb3d4':'#ffffff',i)}},cam:['fs',[0,.1,1.6],{d:7.8,ly:1.7}]}],
[[25,0],{s:'yard',e:'sunset',fn:(u,t)=>{['kid','leo'].forEach((n,i)=>place(n,[i?.8:-.8,1.4,'sit','laugh',{y:.55,yaw:i?-.3:.3,hz:.07*sin(t*9+i)}],u,t));X.pt(0,.3,1.3,1,'#9a5f34',0,3.8,.55,1.1);for(let i=0;i<9;i++){if(i>4)continue;X.pt(-1.05+(i%2)*.62+rnd(i)*.08,2.02+rnd(i+2)*.2,2.02,.1,i%2?'#ffb3d4':'#ffffff',i);X.pt(.45+(i%2)*.62+rnd(i+5)*.08,2.0+rnd(i+3)*.2,2.02,.1,i%2?'#ffffff':'#ffb3d4',i)}},cam:['fs',[0,.3,1.6],{d:6.4,ly:1.8,push:.16}],fx:['hearts',0,0,3.4,1.4]}],
[[26,0],{s:'road',e:'sunset',fn:(u,t)=>{crowd(5,0,1.5,6.4,'stand','wor|tear|flat',{},t,u);place('mayor',[1.55,3.6,'stand','sly',{yaw:-.4}],u,t)},cam:['ws',[0,0,1.5],{d:11.5,h:.4,ly:1.9,f:44}]}],
[[27,0],{s:'yard',e:'sunset',fn:(u,t)=>{place('f3',[-.5,1.6,'hold','wor|tear|smile',{}],u,t);put('bike',.0,.0,2.9,{ry:.4});fee(0,[-.2,4.1,2],t,wt(27,9)-.05,{z:130})},cam:['fs',[0,.1,2],{d:8,ly:1.9}]}],
[[27,10],{s:'ward',sign:{ecg:'DENTIST'},fn:(u,t)=>{place('gran',[-1.1,-1.4,'stand','up|open|smile',{yaw:.5}],u,t);place('doc',[.8,-1.4,'hug','wor|tear|smile',{yaw:-.7}],u,t);fee(0,[.6,4.1,-1],t,wt(27,12),{z:130})},cam:['fs',[0,.1,-1.3],{d:7.8,ly:1.9}]}],
[[27,14,-.05],{s:'plaza',nofount:1,e:'sunset',fn:(u,t)=>{crowd(8,0,0,8.4,'hug','wor|shut|smile',{dz:3},t,u);for(let i=0;i<7;i++){const q=(u-i*.12);if(q>0)tag([(rnd(i+2)-.5)*5.4,3.8+rnd(i+6)*2+q*.6,1.5],'-$100','red',{pop:q,z:64})}},cam:['ws',[0,0,0],{d:12,h:.6,ly:2.6,f:46}],fx:['bills',.2,0,1,0,40,12]}],
[[28,0],{s:'plaza',nofount:1,e:'night',fn:(u,t)=>{crowd(8,0,-.4,8.4,'dance','joy',{dz:2.6},t,u);place('leo',[.75,2.6,'dance','joy'],u,t);place('kid',[-.75,2.6,'dance','joy'],u,t);if(t<wt(28,7)-.05)tag([0,7.2,0],'TOWN: $0','red',{pop:t-wt(28,3),z:110});FX.confetti(t,0,1,0,90,13)},cam:['ws',[0,0,0],{d:12.6,h:.8,ly:2.7,f:46}],fl:[0,6,6,0xffc070,40]}],
[[29,0],{s:'road',e:'night',fn:(u,t)=>{for(let i=0;i<40;i++){const q=(t*.55+rnd(i))%1;X.pt((rnd(i+1)-.5)*3+1.6*sin(q*5+i),1.2+rnd(i+2)*2.6+.4*sin(t*5+i),7-q*34,.5,i%3?'#5fd97a':'#3fb45a',t*4+i,1.3,.7,.05)}place('f1',[-1.7,3,'point','neu|open|o',{yaw:PI-.5}],u,t)},cam:{p:[0,2.4,10],l:[0,2.2,-8],f:44},fl:[1,5,5,0xffd090,20]}],
[[30,0],{s:'sea',fn:(u,t)=>{wave(t);const y=.15*sin(t*1.8);put('boat',.2,-.35+y,-3.4,{});place('mayor',[-1.0,-3.2,'proud','smug',{y:.85+y}],u,t);tag([1.6,3.1+y,-1.9],'$$$','gold',{pop:t-wt(30,7),z:120})},cam:['fs',[0,.6,-3],{d:10.6,ly:2.2}]}],
[[30,8],{s:'sea',fn:(u,t)=>{wave(t);const y=.15*sin(t*1.8);put('boat',.9,-.35+y,-4.4,{});place('mayor',[.1,-4.2,'stand','side',{y:.85+y}],u,t);X.pt(-1.2,.3,1.4,1,'#9a5a34',0,4,.4,2.6);place('kid',[-1.2,1.2,'point','ang|open|flat',{y:.5,yaw:PI-.35}],u,t)},cam:{p:[-1.0,2.8,8.2],l:[-.1,2.3,-3],f:44}}],
[[31,0],{s:'sea',fn:(u,t)=>{wave(t);const y=.12*sin(t*1.8);put('boat',.9,-.35+y,-4.4,{});const n=t>=wt(31,1)-.1,a=t<le(31)&&((t*9|0)%2);place('mayor',[0,-4.2,'stand',n?(a?'ang|half|t2':'smug'):(a?'wor|open|t2':'wor|open|frown'),{y:.85+y}],u,t);fee(0,[.1,4.4,-3.4],t,wt(31,0)+.1,{z:130,life:.8})},cam:['cu',[0,.95,-4.2],{d:5.6,ly:2.2}]}],
[[32,0,-.12],{s:'sea',fn:(u,t)=>{wave(t);X.pt(0,.3,1.4,1,'#9a5a34',0,4,.4,2.6);place('kid',[-.75,1.2,'point','smug',{y:.5}],u,t);place('leo',[.85,1.2,'stand','neu|half|flat',{y:.5}],u,t);fee(0,[0,4.6,1.4],t,wt(32,1)-.05,{s:'-$50',z:170,life:3})},cam:['fs',[0,.5,1.3],{d:7.6,ly:1.95}]}]
]};
