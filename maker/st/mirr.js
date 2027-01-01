// The last night of the month: one mirror nobody covered
export const meta={look:'cine',title:"My reflection shook its head at me",who:{},nar:[1.1,1.02],tail:1,
cover:{t:['HE SAID NO.','I DIDN\'T MOVE'],tag:'THE UNCOVERED MIRROR',who:'kid2',face:'wor|wide|flat',pose:'stand',rim:0x38c8c0,o:{hy:.22}},
music:[[0,'dark'],[1,'none'],[2,'dark'],[6,'none',4],[7,'dark'],[10,'tense'],[14,'none'],[16,'soft'],[18,'none']]};
export const L=[
['N',"My reflection just shook its head at me.",.4],
['N',"I didn't move.",.6],
['N',"In this town, you cover every mirror on the last night of the month. {.15} We forgot the one in our bathroom.",.35],
['N',"Grandma says that on that night, they don't have to copy you. {.2} So you never let them see you.",.35],
['N',"I grabbed a towel to cover him up. {.15} He put both hands flat on the glass. {.25} Stop.",.4],
['N',"Then he looked past me. {.25} And all the color went out of his face.",.45],
['N',"I turned around. {.35} There was nothing there. {.15} Just the door. And it was shut.",.45],
['N',"He breathed on the glass, and he wrote one word. {.2} It was backwards. It took me a second.",.5],
['N',"Door.",.5],
['N',"Not my door. {.3} His.",.5],
['N',"In the mirror, the door behind him was open. {.2} And something on the other side was pushing.",.4],
['N',"He ran. He put his back against it. {.15} It hit him. {.3} It hit him again. {.25} His feet were sliding across the floor.",.4],
['N',"He was looking right at me. {.25} And I finally got it. He only gets to be as strong as I am.",.4],
['N',"So I put my back against my door. There was nothing behind it. {.2} I pushed anyway. I pushed as hard as I could.",.5],
['N',"And in the mirror, his door slammed shut.",.7],
['N',"He slid down to the floor. So did I. {.3} We just sat there, looking at each other.",.5],
['N',"They were never trying to get out. {.25} They were holding the door for us.",.45],
['N',"This morning, I brushed my teeth. So did he. {.2} I smiled. So did he.",.6],
['N',"Then he looked at my door.",1.3]];
export const sfx=[[0,0,'tick',.5],[0,4,'heart',.5],[1,1,'boom',.35],[2,4,'whoosh',.25],[4,2,'whoosh',.3],[4,'flat','thud',.5],[5,8,'heart',.6],[6,1,'steps',.25],[7,1,'breath',.5],[7,'wrote','write',.35],[8,0,'boom',.45],[9,3,'heart',.6],[10,7,'door',.35],[10,13,'scratch',.15],[11,1,'runs',.45],[11,9,'boom',.6],[11,'him','thud',.3],[11,12,'boom',.75],[11,'sliding','scratch',.25],[13,9,'thud',.4],[13,-1,'heart',.6],[14,5,'boom',.7],[14,6,'lock',.6],[15,2,'thud',.25],[17,4,'write',.25],[18,0,'tick',.4],[18,4,'boom',.5],[18,-1,'creak',.45,.5]];
export const SH=X=>{const{sin,cos,PI,abs,put,PR,pt,place,S,mix,wt,le,cl,pcam,door,fogw,orb,bulb,C}=X,floor=Math.floor;
const cool=[.7,.9,0xbfe8ea,1.15,.9],warm=[-.6,.9,0xffe6c0,1.1,.9],DC={c:0x6a4a34,v:0x020303,k:1.12};
// M: what is in the mirror. R: the real room, seen from the mirror's side
const M=(f,c,o={})=>({s:'mirr',e:'inN',amb:o.amb??1.75,rimI:1.2,sh:o.sh,key:o.key||cool,fn:(u,t,d)=>{bulb(1);door(.95,0,-6.8,typeof o.dr=='function'?o.dr(u,t):o.dr||0,DC);f(u,t,d);return pcam(...c)(u,t,d)},post:O=>{O.fillStyle='rgba(20,120,130,.10)';O.fillRect(0,0,1080,1920)},...o.x});
const R=(f,c,o={})=>({s:'mirr',e:'inN',amb:o.amb??1.7,rimI:1.2,sh:o.sh,key:o.key||warm,fn:(u,t,d)=>{bulb(1);door(-.95,0,-6.8,typeof o.dr=='function'?o.dr(u,t):o.dr||0,DC);f(u,t,d);return pcam(...c)(u,t,d)},...o.x});
const B=(f,u,t,o={})=>place('kid',[o.x??-.8,o.z??2.1,o.p||'stand',f,{yaw:PI,...o}],u,t);
const K=(f,u,t,o={})=>place('kid2',[o.x??-.2,o.z??-2.0,o.p||'stand',f,{...o}],u,t);
const br=(u,t,f,o={})=>({y:0,lean:-.16,af:-.35,bf:-.35,ao:.45,bo:.45,lf:.35,rf:.15,...o});
const OTS=[[.4,2.6,7.0],[.33,2.55,6.3],[-.28,2.35,-1],44],CK=[[.35,2.2,3.2],[.25,2.2,2.5],[-.18,2.0,-2],40];
const fog=(n,sx,a=6.3,b=5.3)=>({s:'void',e:'inN',amb:1.2,fn:(u,t,d)=>{const g=fogw('DOOR',n(u,t));g.pl.material.side=X.T.DoubleSide;g.pl.scale.x=typeof sx=='function'?sx(u,t):sx;return pcam([.3,2.2,a],[.1,2.15,b],[0,2.02,0],44,{roll:.02})(u,t,d)}});
return[
[[0,0],M((u,t)=>{B('neu|open|flat',u,t);K('wor|open|flat',u,t,{hy:.55*sin(u*7.5)})},OTS)],
[[0,'shook'],M((u,t)=>K('wor|wide|flat',u,t,{hy:.5*sin(u*7.5+1)}),CK)],
[[1,0],R((u,t)=>place('kid',[.35,-4.6,'stand','wor|wide|flat',{noblink:1}],u,t),[[.2,2.15,-.6],[.25,2.1,-1.1],[.33,1.95,-4.6],42])],
[[2,0],M((u,t)=>{put('sheet',.0,2.95+1.6*(1-S(u,.1,1.1)),.38);place('mom',[.5,1.9,'lift','neu|open|flat',{yaw:PI}],u,t)},[[1.3,2.6,8.2],[1.0,2.6,7.4],[0,2.9,0],46],{key:warm})],
[[2,'month'],{s:'road',e:'night',amb:1.6,fn:(u,t,d)=>pcam([1.2,3.4,13],[.8,3.3,10.5],[-2,3.6,-20],50)(u,t,d)}],
[[2,'We'],M((u,t)=>{B('neu|open|flat',u,t,{x:0,z:2.2});K('neu|open|flat',u,t,{x:0,z:-2.2})},[[-.2,3.5,8.4],[-.1,3.2,7.2],[0,2.5,0],48])],
[[3,0],{s:'home',e:'inN',amb:1.6,key:[-.7,.9,0xffe2b8,1.05,.8],fn:(u,t)=>place('gran',[0,.9,'stand',(t*8|0)%2?'neu|open|t2':'neu|open|flat'],u,t),cam:['cu','gran',{d:4.8,ly:2.4,a:.14,push:.08}]}],
[[3,7],M((u,t)=>{const k=S(u,.15,.8);B('neu|sideR|flat',u,t,{bf:2.6*k,bo:.2*k});K('neu|open|flat',u,t,{})},OTS)],
[[3,'So'],M((u,t)=>K(u>.7?'neu|open|sly':'neu|open|flat',u,t,{hz:.12*S(u,.5,1)}),[[.4,2.3,3.4],[.3,2.25,2.7],[-.18,2.0,-2],40])],
[[4,0],M((u,t)=>{put('sheet',-.75,2.15+.5*S(u,.2,1),1.15,{k:.42});B('ang|open|flat',u,t,{af:1.9,bf:1.9,ao:.15,bo:.15});K('wor|wide|o',u,t)},OTS)],
[[4,'He'],M((u,t)=>{const k=S(u,.1,.4);K('wor|wide|o',u,t,{x:-.1,z:-2.0+.95*k,af:1.6*k,bf:1.6*k,ao:.12,bo:.12})},[[.7,2.4,5.4],[.5,2.3,4.8],[0,2.1,-1],40])],
[[4,'Stop'],M((u,t)=>K('wor|open|'+(u<.35?'t3':'flat'),u,t,{x:0,z:-1.05,af:1.7,bf:1.7,ao:.35,bo:.35}),[[.15,2.1,3.3],[.1,2.05,2.9],[0,1.95,-1],38])],
[[5,0],M((u,t)=>K(u<.5?'wor|open|flat':'wor|up|flat',u,t,{x:0,z:-1.5,hx:-.1*S(u,.4,.8)}),[[-.3,2.3,3.6],[-.2,2.25,3.1],[0,1.95,-1.5],40])],
[[5,'all'],M((u,t)=>K('wor|wide|o',u,t,{x:0,z:-1.3,noblink:1}),[[.15,2.1,3.0],[.05,2.05,2.1],[0,2.0,-1.3],36],{key:[.7,.9,0xd8f4ff,1.5,.8]})],
[[6,0],R((u,t)=>place('kid',[.35,-4.2,'stand','wor|open|flat',{yaw:PI*S(u,.05,.45)}],u,t),[[.9,2.2,.2],[.7,2.2,-.3],[0,1.95,-5],46])],
[[6,'there'],R(()=>{},[[.6,2.4,-.4],[.2,2.2,-1.6],[-.6,2.2,-6.8],50])],
[[6,'door'],R(()=>{},[[.1,2.2,-1.8],[-.1,2.1,-2.9],[-.5,1.95,-6.8],38])],
[[7,0],M((u,t)=>{K('neu|half|o',u,t,{x:0,z:-1.0,hx:.05});},[[.2,2.2,3.4],[.1,2.1,3.0],[0,2.0,-1],38])],
[[7,'wrote'],fog((u,t)=>floor(1+u*3.4),-1)],
[[7,'took'],R((u,t)=>place('kid',[.35,-4.6,'stand','one|half|flat',{hz:.16*S(u,.1,.5)}],u,t),[[.2,2.15,-.7],[.25,2.1,-1.1],[.33,1.95,-4.6],40])],
[[8,0],fog(()=>4,(u)=>-Math.cos(PI*S(u,-.05,.35)),5.3,4.6)],
[[9,0],R((u,t)=>place('kid',[.5,-4.0,'stand',u>.35?'neu|side|flat':'neu|open|flat',{hy:-.4*S(u,.3,.6)}],u,t),[[.5,2.3,.1],[.35,2.25,-.3],[-.1,2.0,-5],46])],
[[9,'His'],M((u,t)=>K('wor|sideR|flat',u,t,{x:-.75,z:-2.4,hy:.5}),[[-.2,2.5,4.4],[0,2.45,2.6],[.25,2.15,-5],42],{dr:.42})],
[[10,0],M(()=>{},[[0,2.5,1.4],[.5,2.3,-2.4],[.95,2.0,-6.8],44],{dr:(u)=>.42+.25*S(u,.8,2.2)})],
[[10,'something'],M((u,t)=>{},[[.1,2.3,-.8],[.2,2.2,-1.9],[.7,2.0,-6.8],42],{sh:.02,dr:(u,t)=>.6+.2*S(u,0,1)+.05*sin(t*23)})],
[[11,0],M((u,t)=>place('kid2',[.1+.6*S(u,0,.6),-2.2-3.4*S(u,0,.7),'run','wor|open|flat',{yaw:PI}],u,t),[[-.3,2.3,1.6],[-.2,2.2,.6],[.6,2.0,-6],46],{dr:.8})],
[[11,'back'],M((u,t)=>place('kid2',[.95,-5.75,'stand','wor|shut|teeth4',br()],u,t),[[.2,2.0,-.8],[.3,2.0,-1.4],[.9,1.8,-6],46],{dr:.28,sh:.02})],
[[11,'hit'],M((u,t)=>{const k=Math.exp(-u*5)*sin(Math.min(u*16,PI));place('kid2',[.95,-5.75+.7*Math.max(0,k),'stand','wor|wide|o',br(0,0,0,{lean:.15*Math.exp(-u*4)-.1})],u,t)},[[1.9,1.6,-1.6],[1.8,1.6,-1.9],[.9,1.8,-6],46],{sh:.05,dr:(u)=>.28+.35*Math.exp(-u*5)})],
[[11,12,-.05],M((u,t)=>{const k=Math.exp(-u*4);place('kid2',[.95,-5.2+.5*k,'stand','ang|shut|teeth6',br(0,0,0,{lean:.2*k-.16})],u,t)},[[.5,2.1,-1.5],[.6,2.1,-1.9],[.9,1.9,-6],40],{sh:.07,dr:(u)=>.5+.35*Math.exp(-u*4)})],
[[11,15],M((u,t)=>place('kid2',[.95,-5.3+u*.55,'stand','ang|shut|teeth6',br()],u,t),[[2.0,.6,-2.0],[1.9,.55,-1.8],[.9,.55,-5],40],{sh:.03,dr:(u)=>.55+.2*u})],
[[12,0],M((u,t)=>place('kid2',[.95,-4.8+.03*sin(t*19),'stand','wor|open|flat',br()],u,t),[[.7,2.0,-.6],[.8,1.95,-1.2],[.95,1.75,-4.8],40],{sh:.025,dr:.75})],
[[12,'finally'],R((u,t)=>place('kid',[.35,-4.6,'stand',u>.6?'up|wide|flat':'wor|open|flat'],u,t),[[.1,2.15,-.5],[.25,2.05,-1.6],[.33,1.95,-4.6],42])],
[[12,'strong'],M((u,t)=>{B('wor|open|flat',u,t);place('kid2',[.95,-4.9+.03*sin(t*19),'stand','wor|shut|teeth4',br()],u,t)},[[.2,2.7,6.8],[.2,2.6,6.1],[.1,2.2,-2],42],{dr:.8,sh:.02})],
[[13,0],R((u,t)=>{const k=S(u,0,.6);place('kid',[.4-1.35*k,-2.8-2.9*k,u<.6?'run':'stand','ang|open|flat',u<.6?{yaw:PI}:br()],u,t)},[[.9,2.3,.0],[.5,2.1,-.5],[-.6,1.9,-6],48])],
[[13,'nothing'],R((u,t)=>place('kid',[-.95,-5.85,'stand','wor|side|flat',br(0,0,0,{hy:-.2})],u,t),[[-.3,2.1,-1.6],[-.4,2.0,-2.0],[-.9,1.8,-6],44])],
[[13,'I'],R((u,t)=>place('kid',[-.95,-5.85,'stand','ang|open|flat',br(0,0,0,{lean:-.22,dy:.01*sin(t*30)})],u,t),[[-1.9,1.5,-1.8],[-1.8,1.5,-2.2],[-.9,1.8,-6],44],{sh:.02})],
[[13,'hard'],R((u,t)=>place('kid',[-.95,-5.85,'stand','ang|shut|teeth6',br(0,0,0,{lean:-.24,dy:.015*sin(t*34)})],u,t),[[-.6,2.0,-2.2],[-.75,1.95,-2.9],[-.95,1.85,-6],38],{sh:.035})],
[[14,0],M((u,t)=>place('kid2',[.95,-5.3-.5*S(t,wt(14,5)-.15,wt(14,5)),'stand','ang|shut|teeth6',br()],u,t),[[.3,2.4,-.2],[.5,2.2,-1.0],[.95,1.9,-6],46],{sh:.04,dr:(u,t)=>.7*(1-S(t,wt(14,5)-.18,wt(14,5)+.02))})],
[[14,6],M((u,t)=>place('kid2',[.95,-5.85,'stand',u>.4?'wor|open|o':'wor|wide|flat',br()],u,t),[[.8,2.0,-2.0],[.85,1.95,-2.4],[.95,1.85,-6],40])],
[[15,0],M((u,t)=>{const k=S(u,.1,.9);place('kid2',[.95,-5.8+.25*k,'stand','wor|half|flat',{y:-.56*.74*k*1.3,lf:1.45*k,rf:1.45*k,af:.5,bf:.5,hx:.12}],u,t)},[[.3,1.7,-.8],[.4,1.4,-1.3],[.95,1.15,-6],44])],
[[15,'So'],R((u,t)=>{const k=S(u,0,.5);place('kid',[-.95,-5.8+.25*k,'stand','wor|half|flat',{y:-.56*.74*k*1.3,lf:1.45*k,rf:1.45*k,af:.5,bf:.5,hx:.12}],u,t)},[[-.3,1.7,-.8],[-.4,1.4,-1.3],[-.95,1.15,-6],44])],
[[15,'looking'],M((u,t)=>place('kid2',[.95,-5.5,'sit','neu|open|flat',{y:.0,af:.5,bf:.5}],u,t),[[.7,1.6,-1.8],[.8,1.55,-2.4],[.95,1.25,-5.5],40])],
[[16,0],M((u,t)=>{B('neu|open|flat',u,t,{x:-.6});K('neu|open|flat',u,t,{x:-.3,z:-2})},[[.9,2.6,5.8],[1.0,2.6,6.6],[.1,2.4,-1],42])],
[[16,'holding'],M((u,t)=>{K('neu|open|flat',u,t,{x:0,z:-1.05,af:1.65*S(u,.1,.6),ao:.15});place('kid',[0,1.35,'stand','neu|open|flat',{yaw:PI,bf:1.65*S(u,.3,.8),bo:.15}],u,t)},[[1.9,2.5,5.2],[1.6,2.4,4.6],[0,2.1,.2],42],{key:[.9,.8,0xffe6c8,1.1,.9]})],
[[17,0],M((u,t)=>{const q=.1*sin(t*16);B('neu|open|flat',u,t,{af:2.05+q,ao:-.5});K('neu|open|teeth2',u,t,{bf:2.05+q,bo:-.5});put('tbr',.05+q*.3,1.88,-1.42,{rz:1.35,k:.6})},OTS,{key:warm})],
[[17,'I',.3],M((u,t)=>{K(t>wt(17,'smiled')+.1?'neu|open|smile':'neu|open|flat',u,t)},CK,{key:warm})],
[[18,0],M((u,t)=>{K(t<wt(18,2)?'neu|open|smile':'neu|up|flat',u,t,{hx:-.1*S(t,wt(18,2)-.1,wt(18,2)+.3),noblink:1})},[[.35,2.15,2.9],[.3,2.1,2.0],[-.18,2.02,-2],38])],
[[18,4,.25],R((u,t)=>place('kid',[.45,-4.2,'stand','neu|wide|flat',{noblink:1}],u,t),[[.45,2.25,.1],[.3,2.2,-.4],[-.05,2.0,-5],44],{dr:(u)=>.0+.5*S(u,.15,1.1)})]
]};
