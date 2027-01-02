import sys,os,json,numpy as np,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
os.chdir('/home/claude/ten');SR=48000
def T(d):return np.arange(int(d*SR))/SR
def filt(x,f,k):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
rng=np.random.default_rng(7)
def noise(d):return rng.standard_normal(int(d*SR))
def sweep(a,b,d,p=1,vib=0,vf=6):t=T(d);f=a*(b/a)**((t/d)**p)*(1+vib*np.sin(2*np.pi*vf*t));return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(x,a=.004,d=.2):t=np.arange(len(x))/SR;return x*np.minimum(1,t/a)*np.exp(-t/d)*np.clip((len(x)/SR-t)/.01,0,1)
def bell(x):return x*np.sin(np.pi*np.arange(len(x))/len(x))**2
def fade(x,a,b):t=np.arange(len(x))/SR;d=len(x)/SR;return x*np.clip(t/a,0,1)*np.clip((d-t)/b,0,1)
def mixn(*xs):
    n=max(len(x) for _,x in xs);o=np.zeros(n)
    for t,x in xs:
        i=int(t*SR)
        if i+len(x)>len(o):o=np.concatenate([o,np.zeros(i+len(x)-len(o))])
        o[i:i+len(x)]+=x
    return o
m2f=lambda m:440*2**((m-69)/12)
def pluck(n,d=.4,dec=.12):f=m2f(n);t=T(d);return env(np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*12)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*20),.003,dec)
def mbox(n,d=2,dec=.5):f=m2f(n);t=T(d);return env(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*7)+.15*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*14),.002,dec)
def piano(n,d=2.4,dec=.8):f=m2f(n);t=T(d);return env(sum(np.sin(2*np.pi*f*k*t*(1+.0004*k*k))*np.exp(-t*k*1.1)/k**1.3 for k in range(1,7)),.004,dec)
def saw(n,d,det=.004):return sum(((m2f(n)*(1+q)*T(d)+rng.random())%1)*2-1 for q in(-det,0,det))/3
def pad(ns,d,cut=900):return filt(filt(sum(saw(n,d) for n in ns)/len(ns),cut,'lowpass'),60,'highpass')
def boom(d=1.6):return env(sweep(95,32,d,.35),.003,.45)+env(filt(noise(d),180,'lowpass'),.004,.22)*.8
def quack(p=1.0,d=.19):
    t=T(d);f=(330-90*(t/d))*p*(1+.05*np.sin(2*np.pi*34*t));s=((np.cumsum(f)/SR)%1)*2-1;x=filt(s,(850*p,1500*p),'bandpass')*1.6+filt(s,(2300,3100),'bandpass')*.7;return np.tanh(x*2.2)*np.minimum(1,t/.012)*np.clip((d-t)/.05,0,1)*.7
def ducks():return mixn(*[(rng.random()*1.0,quack(.8+rng.random()*.6,.13+rng.random()*.08)*(.35+.5*rng.random())) for _ in range(15)])
def ding(n=88):return mbox(n,1.2,.3)
def cheer(d=1.5):
    x=filt(noise(d),(500,2600),'bandpass')*.5
    for k in range(9):f=350+rng.random()*500;x=x+.05*np.sin(2*np.pi*np.cumsum(f*(1+.12*np.sin(2*np.pi*(4+rng.random()*3)*T(d))))/SR)
    return fade(x,.12,.7)
def step():return env(filt(noise(.1),(150,1400),'bandpass'),.002,.025)
def siren(d=1.3):
    t=T(d);f=np.where((t*3.1)%1<.5,640,880);x=np.sin(2*np.pi*np.cumsum(f)/SR);return fade(np.tanh(x*1.5)*.45,.02,.25)
def sneeze2():return mixn((0,env(filt(noise(.3),(700,3000),'bandpass'),.18,.05)*.5),(.32,env(filt(noise(.25),(900,6000),'bandpass'),.002,.06)*1.2))
def kettle(d=2.6):
    t=T(d);f=(1500+900*np.minimum(1,t/.9))*(1+.012*np.sin(2*np.pi*7*t));x=np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(2*np.pi*np.cumsum(f*1.26)/SR)+.5*filt(noise(d),(2200,5200),'bandpass');return fade(x,.7,.25)*.4
def creak(d=.75):
    t=T(d);f=(95+50*np.sin(np.pi*t/d)+18*np.sin(2*np.pi*3.1*t))*1.0;x=((np.cumsum(f)/SR)%1)*2-1;return fade(filt(x,(500,1900),'bandpass')*(.6+.4*np.sin(2*np.pi*5*t)),.08,.25)
FX={'crunch':lambda:mixn(*[(k*.035,env(filt(noise(.16),(500+90*k,3400),'bandpass'),.006,.035)*(1-.15*k)) for k in range(4)]),'roar':lambda:fade(filt(((np.cumsum(92*(1+.16*np.sin(2*np.pi*3*T(1.5)))*(1+.3*np.sin(np.pi*T(1.5)/1.5)))/SR)%1)*2-1,(90,1100),'bandpass')*(.55+.45*np.sin(2*np.pi*27*T(1.5)))+filt(noise(1.5),(120,900),'bandpass')*.6,.12,.5),'hum':lambda:fade(np.sin(2*np.pi*100*T(1.6))+.5*np.sin(2*np.pi*200*T(1.6))+.25*np.sin(2*np.pi*301*T(1.6)),.1,.4)*(.8+.2*np.sin(2*np.pi*9*T(1.6))),'siren':siren,'kettle':kettle,'creak':creak,'ring':lambda:mixn(*[(k*.5,fade((np.sin(2*np.pi*1320*T(.38))+.8*np.sin(2*np.pi*1660*T(.38))+.3*np.sin(2*np.pi*2900*T(.38)))*(.45+.55*(np.sin(2*np.pi*24*T(.38))>0)),.004,.09)*.5) for k in(0,1)]),'lock':lambda:mixn((0,env(filt(noise(.06),(900,5000),'bandpass'),.001,.014)),(.11,env(sweep(210,70,.35,.5),.002,.09)*1.1+env(filt(noise(.35),(400,3000),'bandpass'),.001,.03)*.9)),'breath':lambda:mixn((0,bell(filt(noise(.8),(500,1800),'bandpass'))*.6),(1.0,bell(filt(noise(.9),(350,1200),'bandpass'))*.5)),'achoo':sneeze2,'quack':lambda:mixn((0,quack()),(.2,quack(.95,.15)*.7)),'ducks':ducks,'pop':lambda:env(sweep(380,980,.11),.002,.04),'ding':ding,'cash':lambda:mixn((0,env(filt(noise(.1),4000,'highpass'),.001,.02)),(.05,ding(91)*.7),(.12,ding(96)*.8)),'coin':lambda:mixn((0,pluck(83,.2,.06)),(.07,pluck(88,.5,.16))),'uncoin':lambda:mixn((0,pluck(76,.2,.07)),(.09,pluck(69,.4,.13))),'boing':lambda:env(sweep(200,640,.4,.6,.12,17),.004,.16),'thud':lambda:env(sweep(150,45,.32,.5),.003,.1)+env(filt(noise(.32),900,'lowpass'),.002,.04)*.6,'whoosh':lambda:bell(filt(noise(.4),(500,3500),'bandpass')),'scratch':lambda:mixn((0,sweep(300,1800,.08)*.6),(.09,sweep(1700,220,.22)*np.linspace(1,0,int(.22*SR))*.7),(0,bell(filt(noise(.3),(900,4000),'bandpass'))*.5)),'boom':boom,'beep':lambda:fade(np.sin(2*np.pi*1100*T(.12)),.004,.02),'beeps':lambda:mixn(*[(k*.24,fade(np.sin(2*np.pi*1400*T(.1)),.004,.02)) for k in range(3)]),'down':lambda:env(sweep(700,70,.8,.8),.004,.4),'up':lambda:fade(sweep(200,1200,.7,1.2),.01,.15)*.7,'sneeze':lambda:mixn((0,bell(filt(noise(.35),(700,2600),'bandpass'))*.4),(.33,env(filt(noise(.35),(900,6000),'bandpass'),.003,.09)*1.2)),'heli':lambda:fade(filt(noise(1.8),500,'lowpass')*(.35+.65*(np.sin(2*np.pi*13*T(1.8))>0)),.3,.5)*1.6,'truck':lambda:fade(filt(sum(np.sign(np.sin(2*np.pi*f*T(1.6))) for f in(55,83)),420,'lowpass'),.2,.4)*.6,'horn':lambda:fade(filt(np.sign(np.sin(2*np.pi*311*T(.75)))+np.sign(np.sin(2*np.pi*370*T(.75))),2200,'lowpass'),.02,.08)*.4,'bark':lambda:mixn(*[(k*.24,env(filt(np.sign(sweep(520,260,.13)),(350,2200),'bandpass'),.004,.05)*1.1) for k in(0,1)]),'cheer':cheer,'glass':lambda:mixn(*[(rng.random()*.16,env(np.sin(2*np.pi*(2400+rng.random()*4200)*T(.35)),.001,.06)*.3) for _ in range(16)],(0,env(filt(noise(.3),3000,'highpass'),.001,.05)*.7)),'door':lambda:env(filt(noise(.4),500,'lowpass'),.002,.08)*1.5,'knock':lambda:mixn(*[(k*.17,env(sweep(220,120,.09),.001,.025)*1.1) for k in range(3)]),'rewind':lambda:fade(filt(np.sign(np.sin(2*np.pi*np.cumsum(700+500*np.sin(2*np.pi*23*T(.7))+900*T(.7))/SR)),(600,4000),'bandpass'),.02,.1)*.4+fade(filt(noise(.7),(1500,6000),'bandpass'),.02,.1)*.25,'sparkle':lambda:mixn(*[(k*.055,mbox(n,1.1,.3)*.5) for k,n in enumerate((76,79,84,88,91))]),'heart':lambda:mixn((0,env(sweep(75,44,.22),.004,.06)),(.24,env(sweep(65,40,.22),.004,.05)*.7)),'fail':lambda:mixn(*[(k*.21,fade(filt(saw(n,.24 if k<2 else .6,.002),1500,'lowpass'),.015,.05)*.8) for k,n in enumerate((62,60,57))]),'meow':lambda:fade(filt(((np.cumsum(520+260*np.sin(np.pi*T(.55)/.55)**1.2)/SR)%1)*2-1,(700,2600),'bandpass'),.05,.18)*.9,'baa':lambda:fade(filt(((np.cumsum(330*(1+.07*np.sin(2*np.pi*9*T(.6))))/SR)%1)*2-1,(600,2200),'bandpass')*(.6+.4*np.sin(2*np.pi*9*T(.6))),.03,.15),'neigh':lambda:fade(filt(((np.cumsum((900-430*T(.8))*(1+.1*np.sin(2*np.pi*15*T(.8))))/SR)%1)*2-1,(900,3200),'bandpass'),.03,.2)*.8,'snore':lambda:mixn((0,bell(filt(noise(.7),(90,420),'bandpass')*(np.sin(2*np.pi*24*T(.7))>0))*1.6),(.8,bell(filt(noise(.5),(900,2400),'bandpass'))*.35)),'wind':lambda:bell(filt(noise(1.6),(250,900),'bandpass'))*.9,'storm':lambda:fade(filt(noise(2.6),(120,900),'bandpass')*(1+.5*np.sin(2*np.pi*1.7*T(2.6))),.2,.6)*1.5,'tick':lambda:env(filt(noise(.04),(2500,8000),'bandpass'),.001,.007),'splat':lambda:env(filt(noise(.3),1200,'lowpass'),.002,.06)*1.3+env(sweep(300,80,.3),.002,.06)*.6,'shrink':lambda:env(sweep(1100,300,.3,.7),.004,.14),'grow':lambda:fade(sweep(260,1000,.38,1.2),.01,.08)*.6,'alarm':lambda:fade(np.sin(2*np.pi*np.cumsum(700+160*np.sign(np.sin(2*np.pi*3*T(1.2))))/SR),.02,.1)*.5,'buzz':lambda:fade(filt(np.sign(np.sin(2*np.pi*120*T(.5))),1200,'lowpass'),.01,.05)*.5,'steps':lambda:mixn(*[(k*.2,step()) for k in range(5)]),'runs':lambda:mixn(*[(k*.13,step()*1.2) for k in range(8)]),'write':lambda:bell(filt(noise(.6),(3000,8000),'bandpass')*(np.sin(2*np.pi*11*T(.6))>-.3))*.5,'sting':lambda:fade(sum(saw(n,1.8) for n in(57,58,63,64))/4,.01,1.4)*.8,'click':lambda:env(filt(noise(.05),(1200,6000),'bandpass'),.001,.012),'water':lambda:bell(filt(noise(1),(1500,5000),'bandpass'))*.4,'bubble':lambda:mixn(*[(k*.09,env(sweep(300+k*80,700+k*90,.08),.004,.03)*.6) for k in range(5)]),'crash':lambda:mixn((0,boom(1.2)),(0,env(filt(noise(.9),(300,6000),'bandpass'),.002,.18)*1.1)),'fanfare':lambda:mixn(*[(q,fade(filt(saw(n,l,.003)+saw(n+7,l,.003),2600,'lowpass'),.01,.08)*.5) for q,n,l in((0,67,.13),(.15,67,.13),(.3,72,.5))])}
CH={'comedy':[(60,64,67),(57,60,64),(53,57,60),(55,59,62)],'soft':[(57,60,64),(53,57,60),(60,64,67),(55,59,62)],'heart':[(60,64,67),(55,59,62),(57,60,64),(53,57,60)],'scary':[(45,52,57),(45,51,57)],'epic':[(57,60,64),(53,57,60),(60,64,67),(55,59,62)],'party':[(57,60,64),(53,57,60),(60,64,67),(55,59,62)]}
MEL=[76,0,79,0,81,79,76,0,74,0,72,74,0,76,0,0,77,0,76,0,74,72,69,0,71,0,74,0,79,0,0,0]
def music(st,a,b,put):
    if b-a<.15 or st=='none':return
    if st=='comedy':
        q=60/126/2;i=0
        while a+i*q<b-.05:
            t=a+i*q;c=CH[st][(i//8)%4]
            if i%2==0:put(pluck(c[0]-12+(7 if i%4==2 else 0),.4,.15),t,.34)
            else:[put(pluck(n,.2,.05),t,.095,(k-1)*.5) for k,n in enumerate(c)]
            m=MEL[i%32]
            if m:put(pluck(m,.35,.1),t,.15,.2)
            if i%2:put(env(filt(noise(.05),7000,'highpass'),.001,.018),t,.12)
            if i%4==0:put(env(sweep(130,48,.2,.5),.003,.07),t,.42)
            if i%4==2:put(env(filt(noise(.12),(1200,6000),'bandpass'),.001,.035),t,.22)
            i+=1
    elif st in('soft','heart'):
        L=60/76*2 if st=='heart' else 60/88*2;i=0
        while a+i*L<b:
            c=CH[st][i%4];d=min(L+1.2,b-a-i*L+.5)
            if d>.8:put(fade(pad(c,d,650),.5,.6),a+i*L,.15,0,.5)
            f=piano if st=='heart' else mbox
            for k,n in enumerate((c[0],c[2],c[1]+12,c[2]+12)):
                t=a+i*L+k*L/4
                if t<b-.05:put(f(n+(0 if st=='heart' else 12)),t,.15 if st=='heart' else .07,.25*np.sin(k+i),.45)
            i+=1
    elif st=='scary':
        d=b-a;f=m2f(33);t=T(d);put(fade((np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.007*t)+.3*np.sin(4*np.pi*f*t))*(1+.3*np.sin(2*np.pi*.21*t)),.6,.15),a,.15);i=0
        while a+i*3.2<b:
            dd=min(4.2,b-a-i*3.2+.3)
            if dd>.8:put(fade(pad([(45,52,57,58),(44,51,56,57)][i%2],dd,560),.9,.5),a+i*3.2,.2,0,.5)
            for k,n in enumerate((81,80,76)):
                if a+i*3.2+k*.8<b-.1:put(mbox(n,2,.5),a+i*3.2+k*.8,.05,.3*np.sin(i+k),.6)
            i+=1
    elif st in('dark','tense'):
        # quiet: a low hum, air, and one far-off note now and then. 'tense' adds a slow pulse
        d=b-a;t=T(d);f=m2f(28);x=(np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.5*t+1)+.35*np.sin(2*np.pi*f*2.01*t))*(1+.35*np.sin(2*np.pi*.13*t));put(fade(x,1.0,.4),a,.13)
        put(fade(filt(filt(noise(d),700,'lowpass'),180,'highpass')*(1+.6*np.sin(2*np.pi*.09*t+1)),1.2,.5),a,.035,0,.3)
        i=0
        while a+1.6+i*5.3<b-1:
            put(piano([64,63,59,63][i%4],3,1.2),a+1.6+i*5.3,.07,.35*(-1)**i,.9);i+=1
        if st=='tense':
            i=0
            while a+i*.92<b-.3:put(env(sweep(74,40,.3,.5),.006,.1),a+i*.92,.42);put(env(sweep(66,38,.28,.5),.006,.08),a+i*.92+.2,.26);i+=1
    elif st in('epic','party'):
        bpm=140 if st=='epic' else 128;q=60/bpm/2;i=0
        while a+i*q<b-.05:
            t=a+i*q;c=CH[st][(i//8)%4]
            if i%2==0:put(env(sweep(140,44,.22,.5),.003,.08),t,.55 if i%4==0 or st=='party' else .25)
            if i%4==2:put(env(filt(noise(.16),(900,7000),'bandpass'),.001,.05),t,.32)
            put(env(filt(saw(c[0]-24+(12 if i%2 else 0),.2),520,'lowpass'),.003,.09),t,.35)
            put(env(filt(noise(.04),7500,'highpass'),.001,.012),t,.1)
            if i%8==0:put(fade(pad(c,q*8+.1,1700),.02,.1),t,.24,0,.3)
            m=[c[0]+12,c[1]+12,c[2]+12,c[1]+12][i%4];put(env(filt(saw(m,.18),2600,'lowpass'),.003,.05),t,.09,.3*(-1)**i,.3);i+=1
for n in sys.argv[1:]:
    J=json.load(open(f'st/{n}.tl.json'));LN=J['lines'];D=J['dur'];N=int(D*SR);buf={k:np.zeros((N,2)) for k in('mu','fx','wet')}
    def mk(bus):
        def put(x,t,g=1,pan=0,rv=.12):
            i=int(max(0,t)*SR);x=x[:max(0,N-i)]
            for c,p in((0,1-max(0,pan)),(1,1+min(0,pan))):buf[bus][i:i+len(x),c]+=x*g*p;buf['wet'][i:i+len(x),c]+=x*g*p*rv
        return put
    def at(i,w,o=0):
        l=LN[i]
        if isinstance(w,str):
            k=[j for j,q in enumerate(l['w']) if ''.join(c for c in q[0].lower() if c.isalpha() or c=="'")==w.lower()]
            if not k:print('  ! no word',i,w)
            w=k[0] if k else 0
        if w>=len(l['w']):print('  ! word',i,w,'only',len(l['w']));w=len(l['w'])-1
        return (l['e'] if w==-1 else l['w'][w][1] if w else l['s'])+o
    ms=J['meta']['music'];tt=[0 if k==0 else at(m[0],m[2] if len(m)>2 else 0,-.1) for k,m in enumerate(ms)]+[D-.15]
    pm=mk('mu')
    for m,a,b in zip(ms,tt,tt[1:]):music(m[1],a,b,(lambda x,t,g=1,pan=0,rv=.12,k=(.62 if m[1] in('epic','party') else 1):pm(x,t,g*k,pan,rv)))
    pf=mk('fx')
    for s in J['sfx']:
        i,w,nm=s[:3];g=s[3] if len(s)>3 else .6;o=s[4] if len(s)>4 else 0;x=FX[nm]();x=x/np.abs(x).max();pf(x,at(i,w,o),g*.62,0,.22)
    ir=rng.standard_normal((int(1.8*SR),2))*np.exp(-np.arange(int(1.8*SR))/SR/.4)[:,None];ir=np.stack([filt(filt(ir[:,c],4200,'lowpass'),200,'highpass') for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
    rev=np.stack([fftconvolve(buf['wet'][:,c],ir[:,c])[:N] for c in(0,1)],1)
    vo=np.load(f'st/{n}.vo.npy');vo=np.pad(vo,(0,max(0,N-len(vo))))[:N];v=filt(vo,80,'highpass');v=v+.2*filt(v,(110,260),'bandpass')+.24*filt(v,(2200,4500),'bandpass');v=np.tanh(v*2.2)/1.7
    ev=np.sqrt(np.convolve(vo**2,np.ones(5760)/5760,'same'));dk=(1-.52*np.minimum(1,ev/.05))[:,None];fk=(1-.3*np.minimum(1,ev/.05))[:,None]
    x=buf['mu']*dk*.62+buf['fx']*fk*.75+rev*.8*dk+v[:,None];x=np.tanh(x*1.05);x*=.88/np.abs(x).max();x[-1500:]*=np.linspace(1,0,1500)[:,None];wavfile.write(f'st/{n}.wav',SR,(x*32767).astype(np.int16))
    bg=(buf['mu']*dk*.62+buf['fx']*fk*.75+rev*.8*dk).mean(1);m=ev>.04;print(n,'voice over backing dB',round(20*np.log10(np.sqrt(np.mean(v[m]**2))/np.sqrt(np.mean(bg[m]**2))),1),'len',D)
