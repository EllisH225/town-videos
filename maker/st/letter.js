// Everybody gets one letter from their future self. Mine was blank
export const meta={look:'cine',title:"Everybody gets one letter from their future self. Mine was blank",who:{},narr:'mailman',tones:'calm low dry tense hush warm big warm low warm dry calm low warm warm low tense big calm low hush warm',nar:[1.1,1.02],tail:1,
cover:{t:['MINE','WAS','BLANK'],tag:'THE BLANK LETTER',at:[0,'this',.1],shot:{br:1.25},lay:'stack',hue:'#ffc64a',tc:'#8a4a12',z:170,w:470},
music:[[0,'dark'],[1,'none'],[2,'soft'],[3,'none'],[4,'dark'],[6,'heart'],[8,'soft'],[11,'dark'],[13,'heart'],[16,'dark'],[17,'heart'],[18,'dark'],[20,'none'],[21,'heart']]};
export const L=[["N", "In this town, you get one letter on your tenth birthday. {.15} It's from you, when you're old.", 0.35],
["N", "Mine was blank.", 0.5],
["N", "My brother's said, don't buy the boat. {.15} My best friend's said, marry the baker. {.15} And everybody laughed.", 0.3],
["N", "Then I opened mine. {.2} And the whole room went quiet.", 0.45],
["N", "Because there's only one way to get a blank letter. {.2} You never got old enough to write it.", 0.6],
["N", "Nobody said it out loud. {.15} They were just very, very nice to me. {.15} The baker gave me free bread. Mom checked on me four times a night.", 0.35],
["N", "So I decided something. {.15} If I was going to run out of days, I wasn't going to waste one.", 0.35],
["N", "I jumped in the biggest puddle in town. {.15} I told the girl with the big ears that I liked her ears. {.15} I danced, badly, in front of everybody.", 0.35],
["N", "And every birthday, I waited for it. {.2} Eleven. {.2} Twenty. {.2} Forty.", 0.35],
["N", "Nothing came. {.15} I just got older. {.15} And I forgot to be scared.", 0.4],
["N", "I even got a job. {.15} I'm the mailman. {.15} I wanted to see everybody's face when they opened theirs.", 0.3],
["N", "Then, last week, I turned eighty. {.2} And there was one envelope left in my bag. {.15} It had an empty page in it, and a pen.", 0.35],
["N", "It was my turn to write.", 0.5],
["N", "I had seventy years of things to tell him. {.15} The broken arm. The bad winter. The girl with the big ears. {.15} She was a wonderful wife.", 0.3],
["N", "So I picked up the pen. {.2} And I thought about that little boy. {.15} The puddle. The dancing. All of it.", 0.35],
["N", "He only did those things because the page was empty.", 0.5],
["N", "If I wrote one word, I would take it all away from him.", 0.45],
["N", "So I put the pen down. {.15} I folded the page. {.15} And I mailed it.", 0.45],
["N", "I thought that was the end of it. {.2} But this morning, I had one letter to deliver. {.15} It was for a kid named Benny.", 0.3],
["N", "He opened it right there, on the front step. {.2} And he looked up at me.", 0.4],
["N", "It was blank.", 0.5],
["N", "And I said, oh, Benny. {.25} You are going to have so much fun.", 1.2]];
export const sfx=[[0,0,'whoosh',.35],[1,0,'scratch',.15],[1,2,'boom',.45],[2,4,'bubble',.35],[2,15,'cheer',.3],[3,2,'scratch',.2],[3,9,'heart',.5],[4,11,'heart',.5],[5,16,'pop',.25],[5,22,'tick',.6],[5,23,'tick',.6],[5,24,'tick',.6],[6,13,'door',.4],[7,1,'boing',.2],[7,4,'crash',.16],[7,22,'steps',.4],[7,26,'cheer',.2],[8,7,'click',.5],[8,8,'click',.5],[8,9,'click',.5],[9,6,'sparkle',.14],[10,16,'scratch',.18],[11,5,'ding',.15],[11,10,'scratch',.2],[11,24,'click',.45],[13,10,'thud',.25],[13,13,'wind',.4],[13,22,'sparkle',.16],[14,4,'click',.35],[14,14,'bubble',.25],[16,2,'write',.15],[17,4,'click',.6],[17,6,'scratch',.2],[17,11,'door',.4],[18,11,'scratch',.18],[18,20,'heart',.35],[19,1,'scratch',.25],[20,2,'boom',.35],[21,11,'sparkle',.2]];
export const SH=X=>{const{sin,cos,PI,abs,rnd,put,PR,pt,place,crowd,S,mix,wt,le,cl,pcam,clock,photo,lamp,env,snowf,lamps,pcat,noteT,C}=X,floor=Math.floor;
const WK=[-.5,.22,0xffd8a4,1.35,.85],MK=[-.5,.16,0xffcf9a,1.15,.9];
const H=(f,c,o={})=>({s:'home',e:'inN',amb:o.amb??1.9,rimI:o.rimI,key:o.key||WK,fl:o.fl,sh:o.sh,post:o.post,sat:o.sat,br:o.br,fn:(u,t,d)=>{f(u,t,d);return pcam(...c)(u,t,d)}});
const V=(f,c,o={})=>({s:'void',e:'inN',amb:o.amb??1.3,rimI:o.rimI??2,sh:o.sh,key:o.key||WK,fl:o.fl,post:o.post,sat:o.sat,br:o.br,fn:(u,t,d)=>{f(u,t,d);return pcam(...c)(u,t,d)}});
// out of doors, early or late: yard, road
const Y=(f,c,o={})=>({s:o.s||'yard',e:o.e||'sunset',amb:o.amb??1.8,rimI:o.rimI,key:o.key||MK,fl:o.fl,post:o.post,sat:o.sat,br:o.br,nofount:o.nofount,stage:o.stage,fn:(u,t,d)=>{f(u,t,d);return pcam(...c)(u,t,d)}});
const tk=(t,i,b='flat',a='t2')=>t<le(i)&&(t*9|0)%2?a:b;
const page=(x,y,z,o={})=>put('page',x,y,z,o);
// somebody holding the page up in front of them, seen from the front: the page is low so the face shows
const read=(n,x,z,f,u,t,o={})=>{const k=C[n].k*(o.k||1);place(n,[x,z,'hold',f,{hx:.16,...o}],u,t);page(x,(o.y||0)+1.1*k+(o.py||0),z+1.45*k,{k:.58*k,rx:-.5})};
const cap=s=>O=>photo(O,s);
const cake=(x,y,z,k=.6)=>put('cake',x,y,z,{k});
const party=(u,t,f,o={})=>{[['f1',-1.75,-3.3],['f5',1.75,-3.4],['f2',-.95,-4.3],['f3',.95,-4.3]].forEach(([n,x,z],i)=>place(n,[x,z,o.p||'stand',Array.isArray(f)?f[i]:f,{yaw:-x*.18}],u,t))};
const jump=(u,t,n='mboy')=>{const q=u/.75,y=q<1?3.4*q*(1-q):0;place(n,[.1,1.0-.0*q,q<1?'cheer':'stand',q<1?'up|happy|grin':'neu|shut|grin',{y,dy:0}],u,t);put('pud',0,.03,1.3,{k:1.1});const v=u-.72;if(v>0&&v<1.1)for(let i=0;i<46;i++){const a=i*2.4,s=1.2+2.4*rnd(i);pt(.1+cos(a)*s*v,.1+(2.4+3*rnd(i+3))*v-5.5*v*v,1.3+sin(a)*s*v*.7,.13*(1-v*.7),'#9fc4dc',i)}};
const earsG=(u,t,f,x=0,o={})=>place('ears',[x,0,'stand',f,o],u,t);
const mbx=(n,u,t,o={})=>{const g=put('mailb',.95,0,.4,{k:1.25,ry:-.5});place(n,[-.65,0,'stand','neu|sideR|flat',{hy:.35,hx:.1,...o}],u,t)};
const desk=(f,o={})=>H((u,t,d)=>{lamp(1.45,1.84,-1.9,1,{k:.8});place('mold',[0,-3.5,'sit',f(u,t),{y:.72,hx:.12,...o.m}],u,t);if(!o.np)page(0,1.88,-1.35,{k:.5,rx:-PI/2});},o.c||[[.3,2.9,4.6],[.2,2.9,4.1],[.15,2.25,-3],40],{amb:1.3,key:[.7,.7,0xffd09a,1.1,.7],fl:[1.2,3.3,-1.4,0xffb060,12]});
const top=(f,c,o={})=>H(f,c||[[.5,5.2,1.6],[.35,4.7,1.0],[0,1.8,-1.35],38],{amb:1.7,key:[.7,1.2,0xffdcb0,1.1,.7],fl:[1.6,3.4,-1.4,0xffb060,10],...o});
return[
[[0,0],V((u,t)=>{place('mold',[.45,-.2,'stand','neu|open|flat',{bf:1.4,bo:.02}],u,t);const k=S(u,0,.9);env(-.1-.1*k,1.52+.03*sin(t*2),1.5+.6*k,{k:.56,ry:.12-.1*k,rz:.06})},[[-.5,2.2,6.9],[-.3,2.2,6.3],[.05,2.3,0],42])],
[[0,'tenth',-.1],H((u,t)=>{cake(1.0,1.84,-1.3,.5);place('mboy',[-.15,-2.95,'stand','up|happy|smile',{y:.72}],u,t);party(u,t,'neu|happy|smile')},[[.3,3.0,6.8],[.2,2.9,6.2],[0,2.5,-3],46],{fl:[0,3.4,-1.2,0xffb050,14]})],
[[0,"It's"],V((u,t)=>env(0,1.6,0,{k:1.1,ry:-.5+.45*S(u,0,1),rz:.05}),[[.3,1.8,5.0],[.2,1.7,4.5],[0,1.35,0],40])],
[[0,'when',-.05],V((u,t)=>place('mold',[0,0,'stand','neu|open|flat'],u,t),[[-.2,2.5,4.6],[-.1,2.5,4.1],[0,2.5,0],38])],
[[1,0],V((u,t)=>{page(0,1.95,0,{k:.95,ry:-.1,rz:.03})},[[.3,2.0,5.2],[.15,1.95,4.1],[0,1.65,0],40],{amb:1.1,key:[-.7,.5,0xffd8a4,.62,.7]})],
[[2,0],H((u,t)=>read('f7',0,.6,'up|down|o',u,t),[[.3,2.3,6.6],[.2,2.3,6.1],[0,2.1,.6],42])],
[[2,'buy',-.15],{s:'sea',e:'sunset',amb:1.7,key:MK,fn:(u,t,d)=>{put('boat',-.2,-.35-.5*u,-2,{ry:.35,rz:-.1-.16*u,k:.9});place('f7',[.2,-1.9,'shrug','neu|half|flat',{y:.35-.45*u}],u,t);for(let i=0;i<14;i++){const q=(t*.8+rnd(i))%1;pt(-1.6+3.4*rnd(i+2),-.05+q*.5,-.2+rnd(i+4),.16*(1-q),'#cfe6f2')}return pcam([.6,2.2,9.4],[.5,2.1,8.9],[0,2.0,-2],46)(u,t,d)}}],
[[2,'My7',0],0].map((q,i)=>i?{s:'shop',e:'in',amb:1.6,sign:{shop:'BREAD'},fn:(u,t,d)=>{place('baker',[.85,-3.9,'stand','neu|open|smile',{y:.3,yaw:-.3}],u,t);put('bread',.5,2.3,-2.5,{k:.7});place('f0',[-.9,-.5,'stand',u>1?'up|wide|o':'neu|open|smile',{yaw:u>1?.3:PI-.6}],u,t);return pcam([-.2,2.4,6.2],[-.15,2.4,5.6],[0,2.2,-2.6],44)(u,t,d)}}:[2,7]),
[[2,'And'],H((u,t)=>{cake(1.0,1.84,-1.3,.5);place('mboy',[-.15,-2.95,'stand','up|happy|grin',{y:.72,dy:.04*abs(sin(t*9))}],u,t);party(u,t,'up|happy|grin',{p:'idle'})},[[-.3,2.9,6.4],[-.2,2.9,5.9],[0,2.5,-3],46],{fl:[0,3.4,-1.2,0xffb050,14]})],
[[3,0],H((u,t)=>read('mboy',0,.9,u>1?'wor|down|flat':'up|down|smile',u,t),[[.2,1.9,5.2],[.1,1.8,4.6],[0,1.6,.9],40],{fl:[0,2.6,2.6,0xffb050,5]})],
[[3,'And'],H((u,t)=>{cake(1.0,1.84,-1.3,.5);place('mboy',[-.15,-2.95,'stand','wor|down|flat',{y:.72,hx:.15}],u,t);party(u,t,'wor|open|flat')},[[.1,2.9,6.6],[.05,2.9,5.7],[0,2.5,-3],46],{amb:1.5,fl:[0,3.4,-1.2,0xffb050,8]})],
[[4,0],H((u,t)=>{place('mboy',[-.55,.2,'hold','wor|down|flat',{yaw:PI,hx:.25}],u,t);page(.0,1.55,-.7,{k:.62,rx:-.15,rz:-.05});},[[.5,2.5,3.5],[.4,2.4,2.9],[.1,1.45,-.8],42],{amb:1.9,fl:[.8,2.8,1.2,0xffb868,7]})],
[[4,'You',-.15],H((u,t)=>place('mboy',[0,1,'stand',u>.9?'wor|wide|flat':'wor|open|flat'],u,t),[[.15,1.8,4.8],[.05,1.8,3.6],[0,1.75,1],38],{amb:1.3,key:[-.5,.12,0xffcf9a,1.0,.6]})],
[[5,0],Y((u,t)=>{place('mboy',[0,1.5-u*.3,'walk','wor|side|flat',{hy:.3*sin(u*2.4)}],u,t);[['f1',-1.5,-1.2],['f3',1.5,-1.4],['f6',0,-3.2]].forEach(([n,x,z])=>place(n,[x,z,'stand','wor|open|flat',{yaw:-x*.25,hx:.14}],u,t))},[[.2,1.8,8.4],[.15,1.8,7.9],[0,1.9,0],44],{s:'road'})],
[[5,'They'],Y((u,t)=>{[['f4',-1.1,0],['f0',1.1,-.1]].forEach(([n,x,z])=>place(n,[x,z,'stand','wor|open|smile',{yaw:-x*.2,hx:.1,bf:u>.5?2.7:0,bo:.2+.3*sin(t*9)}],u,t))},[[.1,2.3,7.0],[.05,2.3,6.5],[0,2.2,0],42],{s:'road'})],
[[5,'The13',0],0].map((q,i)=>i?{s:'shop',e:'in',amb:1.7,sign:{shop:'BREAD'},fn:(u,t,d)=>{const k=S(u,.1,.9);place('baker',[.8,-.9,'hold','wor|open|smile',{yaw:-.7,hx:.15}],u,t);place('mboy',[-1.0,0,'hold','neu|sideR|flat',{yaw:.9}],u,t);put('bread',.15-.75*k,1.5-.15*k,.1,{k:.55,ry:.3});return pcam([.1,2.2,7.2],[.05,2.2,6.7],[0,1.9,-.4],42)(u,t,d)}}:[5,13]),
[[5,'Mom'],{s:'bed',e:'inN',amb:1.5,key:[.7,.9,0xffdcb0,.95,.8],fn:(u,t,d)=>{place('mboy',[-1.6,-1.9,'lie','neu|up|flat',{y:1.55,nohat:1}],u,t);place('f6',[.75,-3.3,'stand','wor|open|flat',{yaw:-1.0,hx:.25}],u,t);return pcam([-.5,4.3,3.0],[-.5,4.2,2.5],[-.5,2.0,-3.2],46)(u,t,d)},fl:[.9,3.0,-1.6,0xffb060,8]}],
[[5,'four'],H((u,t)=>clock(-.3,4.6,-5.4,1+floor(u*4),[10,0,20,0][floor(u*4)%4],t*3),[[.3,4.0,-1.8],[.1,4.2,-2.4],[-.3,4.5,-5.4],42])],
[[6,0],{s:'bed',e:'inN',amb:1.6,key:[-.6,.8,0xc4d4fa,1.1,.8],fn:(u,t,d)=>{place('mboy',[-1.6,-3.3,'sit','neu|open|flat',{y:1.45,nohat:1}],u,t);return pcam([-.9,2.9,1.2],[-1.1,2.8,.5],[-1.6,2.45,-3.4],40)(u,t,d)}}],
[[6,'If'],Y((u,t)=>place('mboy',[-.4,-4.4,'stand','wor|open|flat',{}],u,t),[[.3,1.9,.4],[.2,1.9,-.2],[-.4,1.75,-4.4],40])],
[[6,'I13',0],0].map((q,i)=>i?Y((u,t)=>place('mboy',[-.4,-4+u*3.2,'run','ang|open|smile',{}],u,t),[[1.3,1.1,7.4],[1.1,1.1,7.0],[-.1,1.7,-3],46]):[6,13]),
[[7,0],Y((u,t)=>jump(u-.15,t),[[.6,1.2,8.0],[.5,1.2,7.4],[.1,1.7,1],42])],
[[7,'I7',0],0].map((q,i)=>i?Y((u,t)=>{earsG(u,t,'neu|open|flat',.95,{yaw:-.6});place('mboy',[-.9,.2,'stand','neu|open|'+tk(t,7),{yaw:.7}],u,t)},[[.1,1.7,6.6],[.05,1.7,6.0],[0,1.55,0],42],{s:'road'}):[7,7]),
[[7,'big14',0],0].map((q,i)=>i?Y((u,t)=>earsG(u,t,t>wt(7,20)-.3?'up|happy|smile':'neu|open|flat'),[[.2,1.75,4.6],[.1,1.75,4.0],[0,1.7,0],38],{s:'road'}):[7,14]),
[[7,'danced'],Y((u,t)=>{place('mboy',[0,-5.8,'dance',u>1.2?'up|happy|grin':'neu|shut|grin',{y:1.2}],u,t);for(let i=0;i<5;i++)place('f'+[1,3,5,4,2][i],[(i-2)*1.25,-2.0+.2*(i%2),'stand','neu|open|flat',{yaw:PI,y:-1.3}],u,t)},[[.4,3.4,4.6],[.3,3.3,4.0],[0,2.3,-5],46],{s:'plaza',stage:1,e:'night',amb:1.7,key:[-.5,.8,0xffe0b0,1.5,.81]})],
[[7,'everybody'],Y((u,t)=>{earsG(u,t,'up|happy|grin',-.6,{dy:.06*abs(sin(t*9))});place('f5',[.9,-.6,'stand','one|half|flat'],u,t)},[[.1,1.9,6.4],[.05,1.9,6.0],[.1,1.8,-.2],42],{s:'plaza',e:'night',nofount:1,key:[-.5,.8,0xffe0b0,1.3,.8]})],
[[8,0],Y((u,t)=>mbx('mboy',u,t,{yaw:.3}),[[.4,1.8,7.4],[.3,1.8,6.9],[.1,1.7,0],42])],
[[8,'Eleven',-.05],Y((u,t)=>mbx('mboy',u,t,{k:1.1}),[[.1,2.0,8],[.1,2.0,7.7],[.1,1.9,0],42])],
[[8,'Twenty',-.05],Y((u,t)=>mbx('myng',u,t),[[.1,2.0,8],[.1,2.0,7.7],[.1,1.9,0],42],{e:'day'})],
[[8,'Forty',-.05],Y((u,t)=>mbx('mman',u,t),[[.1,2.0,8],[.1,2.0,7.7],[.1,1.9,0],42])],
[[9,0],Y((u,t)=>{const g=put('mailb',0,0,0,{k:1.5})},[[1.9,2.7,4.4],[1.6,2.7,3.9],[0,2.45,0],38],{amb:1.9})],
[[9,'I'],Y((u,t)=>place('mman',[0,0,'stand','neu|open|'+(u>1.2?'smile':'flat')],u,t),[[.2,2.6,5.0],[.1,2.6,4.4],[0,2.6,0],38],{s:'road'})],
[[9,'And'],Y((u,t)=>{place('mold',[-.6,-1+u*1.1,'walk','neu|happy|smile'],u,t);place('earw',[1.05,-1+u*1.1,'walk','neu|happy|smile',{}],u,t)},[[.3,1.7,8.6],[.3,1.7,8.2],[.1,2.0,0],42],{s:'road'})],
[[10,0],Y((u,t)=>{place('mman',[0,-1+u*.8,'walk','neu|open|smile'],u,t);put('mbag',.95,1.05,-.85+u*.8,{k:.7,ry:.2})},[[-.4,1.6,7.8],[-.4,1.6,7.4],[.1,2.0,0],42],{s:'road'})],
[[10,'wanted',-.1],Y((u,t)=>{const k=S(u,.1,.8);place('mman',[.95,0,'stand','neu|down|smile',{yaw:-.8,bf:1.3,bo:-.1,hx:.15}],u,t);place('maya',[-1.0,.5,'hold','up|open|smile',{yaw:.9}],u,t);env(.3-.5*k,1.65-.1*k,.95,{k:.42,ry:.2})},[[.1,2.1,7.2],[.05,2.1,6.7],[0,1.9,.2],42])],
[[10,'opened',-.3],Y((u,t)=>read('maya',0,.6,u>.4?'up|happy|grin':'up|down|o',u,t,{hx:u>.4?0:.16}),[[-.1,1.9,5.3],[-.05,1.9,4.9],[0,1.8,.6],40])],
[[11,0],desk(u=>'neu|half|flat',{np:1,c:[[-.3,2.9,5.6],[-.2,2.9,5.0],[.1,2.3,-3],42]})],
[[11,'eighty',-.35],V((u,t)=>{cake(0,.3,0,1);},[[.6,2.2,4.8],[.4,2.1,4.3],[0,1.2,0],40])],
[[11,'And6',0],0].map((q,i)=>i?top((u,t)=>{put('mbag',0,1.84,-1.9,{k:.8});env(.1,1.95+.9*S(u,.4,1.6),-.95,{k:.4,rx:-.35})},[[.4,3.9,2.6],[.3,3.7,2.1],[0,2.35,-1.6],40]):[11,6]),
[[11,'It'],top((u,t)=>{page(-.28,1.88,-1.35,{k:.5,rx:-PI/2,rz:.06});if(t>wt(11,'pen')-.45)put('pen',.5,1.9+.5*(1-S(t,wt(11,'pen')-.4,wt(11,'pen'))),-1.3,{rx:-PI/2,rz:.35,k:.8})})],
[[12,0],desk(u=>'neu|open|flat',{c:[[.1,2.9,1.6],[.05,2.9,1.1],[0,2.65,-3.4],38]})],
[[13,0],desk(u=>'neu|down|smile',{c:[[-.4,2.9,3.6],[-.3,2.9,3.0],[.1,2.35,-3],42]})],
[[13,'broken',-.1],Y((u,t)=>{place('mboy',[0,0,'stand','wor|open|sly',{bf:1.45,bo:-.5}],u,t);pt(-.16,1.15,.36,1,'#e4dccc',0,.62,.3,.34)},[[.1,1.7,5.0],[.05,1.7,4.8],[0,1.55,0],40],{post:cap('The broken arm'),sat:.6,br:1.1})],
[[13,'bad',-.1],{s:'lane',e:'night',amb:1.9,sat:.5,br:1.15,key:[-.5,.15,0xd4deff,1.2,.95],fn:(u,t,d)=>{lamps(1,0);snowf(t,{c:[0,0,-4],w:22,d:24,n:300});place('mman',[0,-2,'stand','wor|half|flat',{lean:.12}],u,t);return pcam([.3,1.9,6.6],[.2,1.9,6.2],[0,2.1,-2],44)(u,t,d)},post:cap('The bad winter')}],
[[13,15],Y((u,t)=>{place('mboy',[-.75,0,'stand','neu|happy|grin',{yaw:.2}],u,t);earsG(u,t,'neu|happy|smile',.75,{yaw:-.2})},[[.05,1.6,6.2],[.05,1.6,5.9],[0,1.5,0],40],{s:'road',post:cap('Her ears'),sat:.6,br:1.1})],
[[13,'She'],H((u,t)=>{place('mold',[-.85,-.1,'stand','neu|happy|smile',{yaw:.35}],u,t);place('earw',[.85,0,'stand','neu|happy|smile',{yaw:-.35,hz:-.08}],u,t)},[[.1,2.3,7.6],[.05,2.3,7.0],[0,2.15,0],42],{post:cap('Fifty years'),sat:.7,br:1.1})],
[[14,0],top((u,t)=>{page(-.28,1.88,-1.35,{k:.5,rx:-PI/2,rz:.06});put('pen',.3,2.25+.05*sin(t*3),-1.15,{rx:-.55,rz:-.5,k:.8})})],
[[14,'And'],desk(u=>'neu|down|flat',{c:[[.2,2.9,2.0],[.1,2.9,1.4],[0,2.6,-3.4],38]})],
[[14,'puddle',-.2],Y((u,t)=>jump(u+.35,t),[[.4,1.2,7.0],[.35,1.2,6.7],[.1,1.7,1],42],{sat:.75})],
[[14,'dancing',-.2],Y((u,t)=>place('mboy',[0,-5.8,'dance','up|happy|grin',{y:1.2}],u,t),[[.3,2.6,.6],[.2,2.6,.2],[0,2.5,-5.8],44],{s:'plaza',stage:1,e:'night',amb:1.7,sat:.75,key:[-.5,.8,0xffe0b0,1.5,.81]})],
[[14,'All'],desk(u=>'wor|tear|smile',{c:[[-.1,2.9,1.4],[-.05,2.9,1.0],[0,2.65,-3.4],38]})],
[[15,0],V((u,t)=>read('mboy',0,0,'neu|down|flat',u,t),[[.3,1.9,5.6],[.2,1.8,5.0],[0,1.6,0],40])],
[[15,'page',-.25],V((u,t)=>page(0,1.95,0,{k:.95,ry:.1,rz:-.02}),[[-.3,2.0,4.8],[-.1,1.95,4.0],[0,1.65,0],40],{amb:1.1,key:[.7,.5,0xffd8a4,.62,.7]})],
[[16,0],top((u,t)=>{page(-.28,1.88,-1.35,{k:.5,rx:-PI/2,rz:.06});put('pen',.05,2.02+.03*sin(t*14),-1.1,{rx:-.55,rz:-.5,k:.8})},[[.5,3.8,1.0],[.3,3.4,.5],[0,1.85,-1.3],36])],
[[16,'would'],desk(u=>'wor|open|flat',{c:[[.1,2.9,1.5],[.05,2.9,1.0],[0,2.65,-3.4],38]})],
[[17,0],top((u,t)=>{page(-.28,1.88,-1.35,{k:.5,rx:-PI/2,rz:.06});put('pen',.5,1.9+.3*(1-S(u,.3,.9)),-1.3,{rx:-PI/2,rz:.35,k:.8})})],
[[17,'folded',-.1],top((u,t)=>env(0,1.95,-1.35,{k:.6,rx:-PI/2+.15,glow:1}),[[.3,4.6,1.0],[.2,4.2,.5],[0,1.85,-1.35],38])],
[[17,'And'],Y((u,t)=>{put('pbox',1.25,0,-.3,{ry:-.3,k:.9});place('mold',[-.75,.1,'stand','neu|open|smile',{yaw:.55,bf:1.75,bo:-.05}],u,t);const k=S(u,.35,.8);if(k<1)env(.05+.75*k,2.25+.05*k,1.25-.7*k,{k:.38,ry:.3,glow:0})},[[-.1,2.1,9.0],[-.05,2.1,8.4],[.1,2.0,0],42],{s:'road',e:'night',key:[-.4,.15,0xffdcb0,1.3,.85],amb:2.2})],
[[18,0],Y((u,t)=>{place('mold',[-.1,-2+u*.8,'walk','neu|open|flat'],u,t);put('mbag',.9,1.0,-1.85+u*.8,{k:.7,ry:.2})},[[.5,1.6,7.6],[.5,1.6,7.1],[.1,2.0,-1],42],{s:'road'})],
[[18,'morning',-.1],Y((u,t)=>{place('mold',[.0,0,'hold','neu|down|flat',{hx:.22}],u,t);env(0,1.55,1.6,{k:.5,rx:-.3})},[[.3,2.7,5.6],[.2,2.7,5.0],[0,2.2,.4],42])],
[[18,'It'],Y((u,t)=>{place('kid',[-.4,-5.2,'stand','neu|open|flat',{y:.25}],u,t);place('mold',[1.35,-2.4,'stand','neu|open|flat',{yaw:PI+.5}],u,t)},[[-.3,2.3,4.0],[-.3,2.3,3.4],[-.1,2.1,-5],44],{fl:[.8,3.1,-5.2,0xffb868,8]})],
[[18,'Benny',-.2],Y((u,t)=>place('kid',[-.4,-5.0,'stand','neu|open|smile',{y:.25}],u,t),[[-.2,2.4,-.6],[-.25,2.4,-1.0],[-.4,2.25,-5],38],{fl:[.8,3.1,-3.8,0xffb868,7]})],
[[19,0],Y((u,t)=>{read('kid',-.4,-5.0,'neu|down|flat',u,t,{y:.25});},[[.3,2.5,.4],[.15,2.4,-.3],[-.4,2.0,-5],40],{fl:[.8,3.1,-3.8,0xffb868,7]})],
[[19,'And'],Y((u,t)=>place('kid',[-.4,-5.0,'stand',u>.25?'wor|up|flat':'wor|down|flat',{y:.25,hx:-.15*S(u,.15,.5)}],u,t),[[-.3,2.5,-1.0],[-.32,2.5,-1.6],[-.4,2.25,-5],38],{fl:[.8,3.1,-3.8,0xffb868,7]})],
[[20,0],Y((u,t)=>{place('kid',[-.95,-4.6,'hold','wor|down|flat',{yaw:PI,y:.25,hx:.25}],u,t);page(-.3,1.95,-5.5,{k:.62,rx:-.15,rz:-.04})},[[.3,2.9,-1.0],[.15,2.7,-1.8],[-.3,1.75,-5.6],42],{amb:2.6,fl:[.9,2.6,-3.4,0xffd8a0,26]})],
[[21,0],Y((u,t)=>place('mold',[0,-3.2,'stand',t>wt(21,'oh')-.1&&t<le(21)?'neu|open|'+tk(t,21,'smile'):'neu|half|smile'],u,t),[[.2,2.6,1.6],[.1,2.6,1.1],[0,2.6,-3.2],38])],
[[21,'You'],Y((u,t)=>{place('mold',[.95,-3.6,'kneel','neu|open|'+tk(t,21,'smile'),{yaw:-1.0,y:.85,lf:-1.5,rf:-1.5,af:.5,bf:1.1,bo:0}],u,t);place('kid',[-.75,-3.9,'stand','neu|up|flat',{yaw:.9,hx:-.05}],u,t)},[[.2,2.0,3.6],[.15,2.0,3.0],[.05,1.75,-3.8],42],{fl:[.1,3.3,-1.6,0xffc888,8]})],
[[21,'much',-.05],Y((u,t)=>place('mold',[0,-3.2,'stand','neu|happy|'+tk(t,21,'smile','t1'),{hx:.05}],u,t),[[-.1,2.6,1.2],[-.05,2.6,.8],[0,2.62,-3.2],38])],
[[21,'fun',.55],Y((u,t)=>{put('pud',0,.03,1.3,{k:1.1});place('kid',[.1,-.6,'stand',u>.45?'neu|down|smile':'neu|down|flat',{hx:.15}],u,t)},[[.5,1.5,8.0],[.45,1.5,7.5],[.05,1.5,.2],42])]
].map(q=>q)};
