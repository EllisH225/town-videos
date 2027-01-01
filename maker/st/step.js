// Every staircase has thirteen steps. Ours has fourteen
export const meta={look:'cine',title:"Every staircase has thirteen steps. Last night, ours had fourteen",who:{G:'gran'},narr:'benny2',tones:'low calm low warm tense low hush - calm tense low hush dry warm tense warm low calm hush',nar:[1.1,1.02],tail:1,
cover:{t:['ONE STEP','TOO MANY'],tag:'THE FOURTEENTH STEP',at:[4,'twenty',.5],shot:{br:1.9,amb:1.5},lay:'tilt',hue:'#ffc23a',tc:'#7a2b1c'},
music:[[0,'dark'],[2,'none',13],[3,'dark'],[6,'tense'],[9,'tense'],[11,'none'],[14,'heart'],[17,'dark'],[18,'none']]};
export const L=[
['N',"In this town, every staircase has thirteen steps. {.2} Last night, ours had fourteen.",.4],
['N',"You count them out loud, every night, on your way up to bed. {.2} Everybody does.",.25],
['N',"And if there's ever one more, you sleep downstairs, and you don't ask why.",.4],
['N',"I told Mom. {.15} She was sitting in the kitchen, with her hand on her stomach. {.2} She said she was just tired.",.35],
['N',"The next night, there were seventeen steps. {.25} The night after that, twenty.",.35],
['N',"So we all slept in the kitchen. {.25} And every night, above us, we heard it.",.3],
['N',"Knock. {.35} Knock. {.35} Knock. {.3} Like somebody was building something.",.4],
['G',"A house never does that for nothing, Benny.",.4],
['N',"Nobody had ever gone up to look. {.2} So on Friday, when they were all asleep, I took the lamp.",.4],
['N',"Thirteen. That's my room. {.25} Twenty. It was getting warmer. {.25} Twenty five. It smelled like new wood.",.35],
['N',"Twenty six. {.3} And there was a door that we don't have.",.5],
['N',"It was small. It was yellow. {.2} And there was a light on, underneath it.",.4],
['N',"Everything in me said run. {.2} I knocked first. That's just manners.",.5],
['N',"It opened by itself. {.4} And there was no monster. {.2} Just a little room. A little window. {.25} And a crib.",.6],
['N',"I ran down all twenty six steps, and I asked Mom if she had something to tell me.",.35],
['N',"She started to cry. The good kind. {.2} She had only found out that morning.",.4],
['N',"The house knew first. {.25} It was making room.",.6],
['N',"Last night, I went up to say goodnight to the empty crib. {.25} And next to the little door, there was another one.",.5],
['N',"It's a lot bigger.",1.3]];
export const sfx=[[0,0,'creak',.45],[0,8,'thud',.3],[0,12,'creak',.5],[1,0,'steps',.35],[2,4,'heart',.4],[3,1,'steps',.2],[4,5,'creak',.4],[4,'twenty','creak',.5],[5,12,'boom',.3],[6,0,'thud',.75],[6,1,'thud',.8],[6,2,'thud',.85],[6,3,'scratch',.15],[8,9,'steps',.2],[8,17,'click',.5],[9,0,'creak',.45],[9,4,'creak',.45],[9,9,'creak',.5],[10,0,'creak',.5],[10,6,'boom',.45],[11,7,'heart',.5],[12,3,'heart',.6],[12,6,'knock',.7],[13,1,'door',.35],[13,1,'creak',.5,.15],[13,-1,'sparkle',.25],[14,1,'runs',.5],[15,3,'sparkle',.12],[16,3,'heart',.35],[17,3,'creak',.35],[17,18,'heart',.5],[18,2,'boom',.6],[18,3,'creak',.45,.7]];
export const SH=X=>{const{sin,cos,PI,abs,rnd,put,PR,pt,place,S,mix,wt,le,cl,pcam,door,stairs,stY,lamp}=X,floor=Math.floor;
const Sx=(n,f,c,o={})=>({s:'stairs',e:'inN',amb:o.amb??1.8,rimI:o.rimI??1.4,sh:o.sh,key:o.key||[-.5,.9,0xffe2b8,1.1,.9],fn:(u,t,d)=>{const L=stairs(n,o.big);f&&f(u,t,d,L);return pcam(...(typeof c=='function'?c(L):c))(u,t,d)},fl:o.fl,...o.x});
const on=(n,i,u,t,f,o={})=>{const[y,z]=stY(Math.round(i)),a=floor(i),k=i-a,[y0,z0]=stY(a),[y1,z1]=stY(a+1);return place(n,[o.x??0,mix(z0,z1,k),o.p||'walk',f,{y:mix(y0,y1,Math.min(1,k*1.6)),yaw:PI,...o}],u,t)};
const H={s:'home',e:'inN',amb:1.6,key:[-.7,.9,0xffe2b8,1.05,.8]},HD={...H,amb:1.25,key:[.7,.9,0xb8ccff,.85,.8]};
// Benny with the lamp on step i, going up (yaw PI) ; seen from above him
const climb=(u,t,i,f,o={})=>{const a=floor(i),k=i-a,[y0,z0]=stY(a),[y1,z1]=stY(a+1),y=mix(y0,y1,Math.min(1,k*1.6)),z=mix(z0,z1,k);place('kid',[0,z,o.p||'walk',f,{yaw:PI,y,bf:1.45,bo:-.05,...o}],u,t);lamp(.52,y+1.28,z-.92,1,{k:.5});return[y,z]};
const above=(i,a=3.5,b=3.1)=>{const[y,z]=stY(i);return[[.7,y+3.1,z-a-1.6],[.5,y+2.9,z-b-1.4],[0,y+1.5,z],44]};
const near=i=>{const[y,z]=stY(i);return[[.6,y+4.0,z-3.5],[.4,y+3.8,z-3.1],[0,y+1.35,z],46]};
const lf=i=>{const[y,z]=stY(i);return[.5,y+2.1,z-1.7,0xffb060,10]};
const little=(L,op=0)=>door(-.75,L[0],L[1]-3.4,op,{c:0xd8a428,v:0xffdf9a,k:.66});
const sleepers=(u,t,eyes)=>{put('sheet',0,.42,1.1,{rx:-PI/2,k:.62});place('kid',[-.55,2.3,'lie',eyes,{y:.3,nohat:1}],u,t);place('maya',[.75,2.3,'lie','neu|shut|flat',{y:.3}],u,t)};
return[
[[0,0],Sx(13,(u,t)=>on('kid',9.2+u*1.5,u,t,'neu|down|flat',{hx:.12}),above(11))],
[[0,'staircase'],Sx(13,(u,t)=>on('kid',5+u*1.6,u,t,'neu|open|flat'),[[1.2,1.7,5.2],[1.0,2.2,4.2],[0,3.6,-3],44])],
[[0,'last'],Sx(14,(u,t)=>{on('kid',13,u,t,'neu|down|flat',{p:'stand',hx:.25})},[[.3,9.3,-10.6],[.2,9.0,-10.0],[0,7.2,-7],44])],
[[0,'fourteen'],Sx(14,(u,t)=>{on('kid',13,u,t,'wor|wide|o',{p:'stand',hx:.05,lf:.55})},[[.2,7.9,-10.4],[.1,7.8,-9.9],[0,7.45,-7],40])],
[[1,0],Sx(13,(u,t)=>on('leo',6+u*1.7,u,t,(t*7|0)%2?'neu|open|t2':'neu|open|flat'),above(8))],
[[1,'every'],Sx(13,(u,t)=>{on('gran',4.5+u*1.2,u,t,'neu|open|flat',{x:-.5});on('maya',2+u*1.2,u,t,'neu|open|flat',{x:.5})},[[-.9,1.8,6.4],[-.8,2.0,5.9],[0,3.0,-2],46])],
[[1,'Everybody'],Sx(13,(u,t)=>on('mayor',8+u*1.5,u,t,(t*7|0)%2?'neu|half|t2':'neu|half|flat',{nohat:1}),above(10,4.3,4))],
[[2,0],Sx(14,null,[[.5,1.6,7.4],[.2,2.2,4.6],[0,5.2,-6],48],{amb:1.9,fl:[0,4.6,2.4,0xffd8a0,16]})],
[[2,'you'],{...HD,fn:(u,t,d)=>{sleepers(u,t,'neu|up|flat');return pcam([.5,3.6,6.9],[.4,3.3,6.3],[0,.4,1.6],44)(u,t,d)}}],
[[2,'you',1.25],{...H,fn:(u,t)=>place('gran',[0,.9,'stand','neu|side|flat',{hy:-.15}],u,t),cam:['cu','gran',{d:4.7,ly:2.45,a:.12}]}],
[[3,0],{...H,fn:(u,t,d)=>{put('chair',1.0,0,.4,{ry:-.3});place('mom',[1.0,.5,'sit','neu|half|flat',{y:.62,yaw:-.35,af:.85,ao:-.42,bf:.75,bo:-.42,hx:.12}],u,t);place('kid',[-1.2,1.0,'stand',(t*8|0)%2&&u<1?'wor|open|t2':'wor|open|flat',{yaw:.8}],u,t);return pcam([-.2,2.3,9.4],[-.1,2.2,8.8],[0,1.6,.6],42)(u,t,d)}}],
[[3,'hand'],{...H,fn:(u,t,d)=>{put('chair',0,0,.1);place('mom',[0,.2,'sit','neu|half|flat',{y:.62,af:.9,ao:-.46,bf:.8,bo:-.46,hx:.1}],u,t);return pcam([.9,3.0,5.9],[.6,2.9,5.1],[0,2.15,.4],42)(u,t,d)}}],
[[3,'said'],{...H,fn:(u,t)=>place('mom',[0,.9,'stand',t<le(3)&&(t*8|0)%2?'neu|half|t2':'neu|half|smile'],u,t),cam:['cu','mom',{d:4.7,ly:2.45,a:-.12,push:.08}]}],
[[4,0],Sx(17,(u,t)=>place('kid',[-.9,3.4,'stand','neu|up|flat',{yaw:PI,hx:-.2}],u,t),[[1.2,2.6,9.8],[1.0,2.7,9.0],[.1,4.2,-5],50],{fl:[.6,4.6,5.6,0xffd8a0,18],amb:2})],
[[4,'after'],Sx(20,(u,t)=>place('kid',[-.9,3.0,'stand','neu|up|flat',{yaw:PI,hx:-.3}],u,t),[[.9,1.2,9.2],[.7,1.1,8.4],[0,5.6,-7],56],{amb:2,fl:[.6,5.5,3.6,0xffd8a0,20]})],
[[5,0],{...HD,fn:(u,t,d)=>{sleepers(u,t,'neu|shut|flat');put('chair',2.6,0,-.2,{ry:-.5});place('gran',[2.6,-.1,'sit','neu|shut|flat',{y:.62,yaw:-.5,hz:.2}],u,t);return pcam([-.6,4.2,8.4],[-.5,3.9,7.7],[.5,.6,.6],46)(u,t,d)}}],
[[5,'every'],{...HD,fn:(u,t,d)=>{sleepers(u,t,u>.5?'wor|open|flat':'neu|shut|flat');return pcam([-.9,3.4,3.9],[-.75,2.9,3.6],[-.55,.5,1.0],40)(u,t,d)}}],
...[[6,0],[6,1],[6,2]].map(([a,b],i)=>i==1?[[a,b,-.03],{...HD,sh:.03,fn:(u,t)=>place('kid',[0,1.6,'stand','wor|up|flat',{hx:-.15,nohat:1}],u,t),cam:['cu','kid',{d:4.6,ly:2.5,h:.1,a:.1}]}]:[[a,b,-.03],{...HD,amb:2.4,sh:i?.05:.035,fn:(u,t,d)=>{for(let k=0;k<26;k++)pt((rnd(k)-.5)*2.6,6.8-(u*1.3+u*u*2)*(.5+.6*rnd(k+2)),-1.2+(rnd(k+5)-.5)*2,1,'#b8b0a0',k,.035,.05,.035);return pcam([.3,2.2,2.2],[.3,2.3,2.0],[0,6.9,-1.9],50)(u,t,d)},fl:[0,4.5,0,0xffd8a0,20]}]),
[[6,3],Sx(20,(u,t,d,L)=>{},[[.4,2.0,5.4],[.2,2.3,4.2],[0,7.2,-9],50],{amb:1.9,fl:[0,10.6,-9.5,0xffc060,130]})],
[[7,0],{...HD,key:[-.7,.9,0xffe2b8,1,.8],fn:(u,t)=>place('gran',[0,.9,'stand','neu|half|flat'],u,t),cam:['cu','gran',{d:4.4,ly:2.45,a:.05,push:.12}]}],
[[8,0],Sx(26,null,[[.3,.8,6.4],[.2,1.2,4.8],[0,8,-11],54],{amb:1.9,fl:[0,12.5,-13,0xffc060,150]})],
[[8,'So'],{...HD,fn:(u,t,d)=>{put('chair',1.6,0,-.2,{ry:-.3});place('gran',[1.6,-.1,'sit','neu|shut|flat',{y:.62,yaw:-.3,hz:.2}],u,t);place('kid',[-.9,2.2+u*.5,'walk','neu|sideR|flat',{hy:.3}],u,t);return pcam([-.1,2.2,8.6],[-.1,2.1,8.2],[.1,1.6,.6],44)(u,t,d)}}],
[[8,'took'],{...HD,amb:1.1,fn:(u,t)=>{place('kid',[0,1.2,'stand','wor|open|flat',{bf:1.5,bo:-.35,hx:.05}],u,t);lamp(-.42,1.05,2.25,u>.45,{k:.62})},fl:(u)=>[-.4,2.0,2.9,0xffb060,u>.45?6:0],cam:['cu','kid',{d:5.2,ly:2.2,h:.1,a:.1}]}],
[[9,0],Sx(26,(u,t)=>climb(u,t,11.6+u*.8,'wor|up|flat'),near(12.9|0),{amb:1.2,fl:lf(13)})],
[[9,4],Sx(26,(u,t)=>climb(u,t,18.6+u*1.3,'wor|open|flat'),()=>{const[y,z]=stY(20);return[[1.2,y-1.2,z+6.6],[1.0,y-.4,z+5.8],[0,y+2.2,z-1],46]},{amb:1.25,fl:lf(20)})],
[[9,'warmer',-.4],Sx(26,(u,t)=>climb(u,t,20.5+u*.9,'neu|up|flat',{hx:-.05}),above(21.4,2.2,1.9),{amb:1.2,fl:lf(21)})],
[[9,9],Sx(26,(u,t)=>{const[y,z]=climb(u,t,23.6+u*.9,'wor|open|flat');},()=>{const[y,z]=stY(24);return[[-1.3,y+1.6,z+5.2],[-1.2,y+1.6,z+4.4],[.1,y+1.9,z-1],44]},{amb:1.25,fl:lf(25)})],
[[10,0],Sx(26,(u,t)=>climb(u,t,25+.95*S(u,0,.8),'wor|up|flat',{p:u<.8?'walk':'stand'}),above(26,2.4,2.0),{amb:1.25,fl:lf(26)})],
[[10,'there'],Sx(26,(u,t,d,L)=>{little(L);place('kid',[.7,L[1]-.2,'stand','wor|open|flat',{y:L[0],yaw:PI}],u,t)},L=>[[1.3,L[0]+2.6,L[1]+4.6],[.9,L[0]+2.3,L[1]+3.6],[-.2,L[0]+1.5,L[1]-3],44],{amb:1.5,fl:[.2,stY(26)[0]+2.4,stY(26)[1]-.6,0xffb060,15]})],
[[11,0],Sx(26,(u,t,d,L)=>little(L),L=>[[.3,L[0]+1.9,L[1]+1.0],[-.2,L[0]+1.7,L[1]-.1],[-.75,L[0]+1.35,L[1]-3.4],42],{amb:1.7,fl:[.4,stY(26)[0]+2.4,stY(26)[1]-.6,0xffb060,9]})],
[[11,'light'],Sx(26,(u,t,d,L)=>{little(L);pt(-.75,L[0]+.05,L[1]-3.2,1,'#ffe2a0',0,1.2,.07,.06);pt(-.75,L[0]+.012,L[1]-2.85,1,'#c89a50',0,1.3,.01,.6)},L=>[[.5,L[0]+.35,L[1]-.5],[.1,L[0]+.3,L[1]-1.1],[-.75,L[0]+.35,L[1]-3.4],44],{amb:1.0,fl:[-.75,stY(26)[0]+.3,stY(26)[1]-2.2,0xffc060,4]})],
[[12,0],Sx(26,(u,t,d,L)=>{place('kid',[0,L[1]-1.2,'stand','wor|wide|flat',{y:L[0],dy:.012*sin(t*30)}],u,t)},L=>[[.15,L[0]+2.1,L[1]-1.2+3.9],[.1,L[0]+2.05,L[1]-1.2+3.4],[0,L[0]+1.95,L[1]-1.2],40],{key:[-.4,.1,0xffd08a,1.1,.7]})],
[[12,'I'],Sx(26,(u,t,d,L)=>{little(L);place('kid',[-.55,L[1]-2.2,'stand','wor|open|flat',{y:L[0],yaw:PI,bf:1.75+.22*sin(u*20)*(u<1.0?1:0),bo:-.1}],u,t)},L=>[[1.1,L[0]+2.3,L[1]+1.6],[.9,L[0]+2.2,L[1]+1.1],[-.5,L[0]+1.5,L[1]-3],42],{amb:1.5,fl:[.6,stY(26)[0]+2.4,stY(26)[1]-.6,0xffb060,11]})],
[[12,"That's"],Sx(26,(u,t,d,L)=>{place('kid',[0,L[1]-1.2,'stand',u>.5?'one|side|flat':'neu|open|flat',{y:L[0]}],u,t)},L=>[[-.15,L[0]+2.1,L[1]-1.2+3.5],[-.1,L[0]+2.05,L[1]-1.2+3.2],[0,L[0]+1.95,L[1]-1.2],40],{key:[-.4,.1,0xffd08a,1.1,.7]})],
[[13,0],Sx(26,(u,t,d,L)=>{little(L,1.7*S(u,.1,1.1));place('kid',[.75,L[1]-1.5,'stand','wor|open|flat',{y:L[0],yaw:PI+.35}],u,t)},L=>[[1.0,L[0]+2.3,L[1]+2.4],[.8,L[0]+2.1,L[1]+1.6],[-.4,L[0]+1.5,L[1]-3],42],{amb:1.5,fl:[-.6,stY(26)[0]+1.6,stY(26)[1]-2.4,0xffd080,20]})],
[[13,'there'],Sx(26,(u,t,d,L)=>{place('kid',[0,L[1]-1.2,'stand',u>.8?'up|open|o':'wor|wide|flat',{y:L[0]}],u,t)},L=>[[.1,L[0]+2.0,L[1]-1.2+3.4],[.05,L[0]+2.0,L[1]-1.2+3.0],[0,L[0]+1.95,L[1]-1.2],40],{key:[-.2,-.1,0xffd890,1.5,.7]})],
[[13,'Just'],{s:'nurs',e:'in',amb:2.6,key:[-.6,.9,0xffe2b0,1.1,.9],fn:(u,t,d)=>{put('crib',-.35,0,-1.9,{k:1.05,ry:.15});return pcam([.3,2.4,7.4],[.2,2.3,6.6],[.1,1.7,-3],46)(u,t,d)}}],
[[13,'window'],{s:'nurs',e:'in',wn:1,amb:1.5,key:[.6,.7,0xbcd0ff,1.0,.7],fn:(u,t,d)=>pcam([.6,2.8,1.4],[.9,2.9,.6],[1.7,3.1,-3.8],38)(u,t,d)}],
[[13,16],{s:'nurs',e:'in',amb:1.4,key:[-.5,1.1,0xffe2b0,1.3,.6],fn:(u,t,d)=>{put('crib',0,0,-1.6,{k:1.1,ry:.2});return pcam([1.0,3.0,3.6],[.6,2.7,2.5],[0,1.1,-1.6],40)(u,t,d)}}],
[[14,0],Sx(26,(u,t)=>{const i=17-u*6.5,a=floor(i),k=i-a,[y0,z0]=stY(a),[y1,z1]=stY(a+1);place('kid',[0,mix(z0,z1,k),'run','up|open|o',{y:mix(y0,y1,k)}],u,t)},[[.5,2.8,6.6],[.4,2.6,6.9],[0,3.4,-2],50],{amb:1.9,sh:.02})],
[[14,'asked'],{...H,fn:(u,t,d)=>{place('mom',[.85,.2,'stand','neu|open|flat',{yaw:-.5}],u,t);place('kid',[-.85,.9,'stand',(t*8|0)%2?'up|open|t2':'up|open|flat',{yaw:.7,hx:-.15}],u,t);return pcam([.1,2.1,8.4],[0,2.1,7.7],[0,1.85,.4],42)(u,t,d)}}],
[[15,0],{...H,fn:(u,t)=>place('mom',[0,.9,'stand',u>.5?'wor|tear|smile':'wor|down|flat',{af:.9,ao:-.46,bf:.8,bo:-.46}],u,t),cam:['cu','mom',{d:5.0,ly:2.35,a:.1,push:.12}]}],
[[15,'She',1.5],{...H,fn:(u,t,d)=>{const k=S(u,0,.5);place('mom',[.5-.05*k,.2,'hug','neu|shut|smile',{yaw:-.6}],u,t);place('kid',[-.55+.15*k,.8,'hug','neu|shut|smile',{yaw:.9}],u,t);return pcam([.1,2.1,7.4],[0,2.1,6.9],[0,1.85,.3],42)(u,t,d)}}],
[[16,0],{...H,fn:(u,t)=>place('gran',[0,.9,'stand',u>.5?'neu|up|smile':'neu|open|smile',{hx:-.08*S(u,.4,.9)}],u,t),cam:['cu','gran',{d:4.8,ly:2.45,a:-.1}]}],
[[16,'making',-.25],{s:'nurs',e:'in',amb:1.6,key:[-.6,.9,0xffe2b0,1.15,.9],fn:(u,t,d)=>{put('crib',-.2,0,-2.2,{k:1.05,ry:.1});place('mom',[1.5,-.9,'stand','neu|down|smile',{yaw:-.6}],u,t);place('kid',[-1.6,-.8,'stand','neu|open|smile',{yaw:.5}],u,t);place('maya',[-1.0,-3.1,'stand','up|down|grin',{yaw:.3}],u,t);return pcam([.3,2.7,7.6],[.2,2.6,6.8],[0,1.6,-1.6],42)(u,t,d)}}],
[[17,0],Sx(26,(u,t)=>climb(u,t,24+u*.9,'neu|open|smile'),near(25),{amb:1.4,fl:lf(25)})],
[[17,'say'],{s:'nurs',e:'inN',wn:1,amb:1.7,key:[-.6,.9,0xffdca8,1.0,.9],fn:(u,t,d)=>{put('crib',.4,0,-1.9,{k:1.05,ry:-.1});place('kid',[-1.2,-1.3,'stand','neu|down|smile',{yaw:.9,hx:.15,bf:2.6,bo:.2+.2*sin(t*9)}],u,t);return pcam([.5,2.4,5.6],[.4,2.3,5.0],[-.2,1.5,-1.7],42)(u,t,d)}}],
[[17,'next'],Sx(26,(u,t,d,L)=>{place('kid',[-.5,L[1]-1.6,'stand',u>.7?'wor|wide|flat':'neu|open|flat',{y:L[0],yaw:.0,hy:.0+.5*S(u,.35,.8)}],u,t)},L=>[[-.3,L[0]+2.1,L[1]-1.6+3.7],[-.35,L[0]+2.05,L[1]-1.6+3.2],[-.5,L[0]+1.95,L[1]-1.6],40],{amb:1.6})],
[[17,'there'],Sx(26,(u,t,d,L)=>{X.door(-1.5,L[0],L[1]-3.4,0,{c:0xd8a428,v:0xffdf9a,k:.5});place('kid',[-.1,L[1]-.6,'stand','wor|up|flat',{y:L[0],yaw:PI,hx:-.25}],u,t)},L=>[[.9,L[0]+1.5,L[1]+6.2],[.6,L[0]+1.6,L[1]+5.6],[0,L[0]+2.6,L[1]-3],48],{big:1,amb:2.2,fl:[-.6,stY(26)[0]+2.6,stY(26)[1]-1.0,0xffb060,26]})],
[[18,0],Sx(26,(u,t,d,L)=>{},L=>[[.2,L[0]+.9,L[1]+3.6],[.45,L[0]+1.4,L[1]+2.2],[.5,L[0]+2.7,L[1]-3.4],50],{big:1,amb:1.9,fl:[-.3,stY(26)[0]+2.2,stY(26)[1]-.6,0xffb060,30]})]
]};
