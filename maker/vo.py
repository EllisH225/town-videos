import sys,json,re,difflib,subprocess,os,numpy as np,sherpa_onnx
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly,butter,sosfilt
from num2words import num2words
from say import phon
os.chdir('/home/claude/ten');T='/home/claude/tts/';P=T+'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/';SR=48000
K=Kokoro(T+'kokoro-v1.0.onnx',T+'voices-v1.0.bin')
A=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=P+'encoder.int8.onnx',decoder=P+'decoder.int8.onnx',joiner=P+'joiner.int8.onnx',tokens=P+'tokens.txt',num_threads=2,model_type='nemo_transducer')
# Two smaller recognisers listen to every line, clean and over noise like a phone speaker in a room.
z=T+'sherpa-onnx-zipformer-small-en-2023-06-26/';m=T+'sherpa-onnx-moonshine-tiny-en-int8/'
EAR=[sherpa_onnx.OfflineRecognizer.from_transducer(encoder=z+'encoder-epoch-99-avg-1.onnx',decoder=z+'decoder-epoch-99-avg-1.onnx',joiner=z+'joiner-epoch-99-avg-1.onnx',tokens=z+'tokens.txt',num_threads=2),
 sherpa_onnx.OfflineRecognizer.from_moonshine(preprocessor=m+'preprocess.onnx',encoder=m+'encode.int8.onnx',uncached_decoder=m+'uncached_decode.int8.onnx',cached_decoder=m+'cached_decode.int8.onnx',tokens=m+'tokens.txt',num_threads=2)]
NZ=np.convolve(np.random.default_rng(1).standard_normal(16000*30),np.ones(8)/8,'same');NZ/=NZ.std()
def plain(s):
    s=s.lower().replace('’',"'");s=re.sub(r'\$(\d+)',r'\1 dollars',s);s=re.sub(r'\d+',lambda k:' '+num2words(int(k[0])).replace(' and ',' ')+' ',s);return re.sub('[^a-z]','',s.replace('neighbour','neighbor'))
def lev(a,b):
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,d[0]=d[0],i
        for j,y in enumerate(b,1):p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(x!=y))
    return d[-1]
def listen(a,text):
    # -> (share of letters misheard clean by the better ear, average over noise, what was heard)
    x=resample_poly(a,1,3);x=np.concatenate([np.zeros(4800),x,np.zeros(8000)]);k=np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.7;ref=plain(text);o=[]
    for q in(0,k):
        for e in EAR:
            st=e.create_stream();st.accept_waveform(16000,(x+NZ[:len(x)]*q).astype(np.float32));e.decode_stream(st);h=st.result.text;o.append((lev(ref,plain(h))/max(1,len(ref)),h))
    b=min(o[:2]);return b[0],(o[2][0]+o[3][0])/2,b[1]
HP=butter(2,3200,'high',fs=SR,output='sos')
PACE=.92 # slightly under the speed written in each story: words blur above it
def say(text,vo,sp,pi,lg,tone=None):
    gb=lg=='en-gb';ph,unk=phon(text,gb);best=None
    if tone=='scared' and ph.endswith('.'):ph=ph[:-1]+'!'
    sh=len(text.split())<3;ex=ph.rstrip('.!?')
    # one or two words on their own come out odd most often, so give those more takes
    for f,p in((1,ph),(.94,ph),(1.05,ph),(.94,None))+(((.85,ex+'!'),(.85,ex+','),(.8,ph),(1.15,ph)) if sh else ()):
        a,_=K.create(p or text,voice=vo,speed=sp*PACE*f/pi,lang=lg,is_phonemes=bool(p));a=resample_poly(a,200,round(100*pi));c,n,h=listen(a,text);sc=2*c+n+.02*abs(1-f)*10
        if best is None or sc<best[0]-.03:best=(sc,a,c,h,f)
        if best[2]==0 and best[0]<.12:break
    return best[1],best[2],best[3],unk
VO={'M':('af_sarah',1.0,1.0,'en-us'),'D':('am_onyx',1.05,1.0,'en-us'),'G':('bf_emma',.95,.96,'en-gb'),'K':('am_puck',1.1,1.24,'en-us'),'P':('af_bella',1.08,1.16,'en-us'),'B':('bm_george',1.15,1.0,'en-gb'),'Y':('am_michael',1.0,.92,'en-us')}
# Who is telling the story: meta.narr picks one. (voice, speed, pitch, accent). Always a man: Ellis doesn't want a woman narrating (1 Jan 2027).
NARR={'benny':('am_fenrir',1.1,1.02,'en-us'),'benny2':('am_liam',1.08,1.04,'en-us'),'leo':('am_puck',1.1,1.04,'en-us'),'dad':('am_eric',1.04,.94,'en-us'),'mailman':('bm_george',1.03,.95,'en-gb'),'driver':('am_michael',1.0,.95,'en-us'),'mayor':('bm_lewis',1.04,.98,'en-gb'),'monster':('am_eric',.98,.84,'en-us')}
# How a line is said: a little of a second voice mixed in, then (share, speed, pitch, loudness dB, breath)
TONES={'calm':(None,0,1,1,0,0),'low':('am_michael',.4,.88,.94,-1,0),'hush':('af_nicole',.36,.93,.92,-2,.5),'tense':('am_eric',.4,1.07,1.02,.3,0),'scared':('am_puck',.45,1.12,1.05,1.2,0),'warm':('am_michael',.45,.93,.97,-.5,0),'dry':('am_liam',.4,1.0,.98,0,0),'big':('am_onyx',.3,.93,.98,1.8,0)}
def toned(v,tone):
    vo,sp,pi,lg=v;o,w,s,q,db,br=TONES[tone];vv=K.get_voice_style(vo)
    return ((vv*(1-w)+K.get_voice_style(o)*w).astype(np.float32) if o and o!=vo else vv,sp*s,pi*q,lg),10**(db/20),br
NUM=dict(zip('zero one two three four five six seven eight nine ten eleven twelve'.split(),map(str,range(13))))
def nm(w):w=re.sub(r"[^\w']",'',w.lower());return NUM.get(w,w)
def align(a,words):
    x=resample_poly(a,1,3).astype(np.float32);x=np.concatenate([np.zeros(4800,np.float32),x,np.zeros(8000,np.float32)]);st=A.create_stream();st.accept_waveform(16000,x);A.decode_stream(st);r=st.result;h=[]
    for tk,ts in zip(r.tokens,r.timestamps):
        if tk.startswith((' ','▁')) or not h:h.append([tk.strip(' ▁'),ts-.3])
        else:h[-1][0]+=tk
    h=[[nm(w),t] for w,t in h if nm(w)];ref=[nm(w) for w in words];s=[None]*len(ref)
    for b in difflib.SequenceMatcher(None,ref,[q[0] for q in h],autojunk=False).get_matching_blocks():
        for k in range(b.size):s[b.a+k]=max(0,h[b.b+k][1])
    miss=[words[i] for i,v in enumerate(s) if v is None];s[0]=0;i=0
    while i<len(s):
        if s[i] is None:
            j=i
            while j<len(s) and s[j] is None:j+=1
            e=s[j] if j<len(s) else len(a)/SR
            wl=np.array([len(words[k])+1.5 for k in range(i-1,j)]);c=np.cumsum(wl)/wl.sum()
            for k in range(i,j):s[k]=s[i-1]+(e-s[i-1])*c[k-i]
            i=j
        i+=1
    return s,miss,r.text
for n in sys.argv[1:]:
    ST=json.loads(subprocess.check_output(['node','-e',f"import('./st/{n}.js').then(m=>console.log(JSON.stringify({{L:m.L,meta:m.meta,sfx:m.sfx||[]}})))"]));sp0,pi0=ST['meta'].get('nar',[1.14,1.1]);V={**VO,'N':NARR[ST['meta']['narr']] if ST['meta'].get('narr') else ('am_fenrir',sp0,pi0,'en-us')}
    for k in 'KPMDGBY':
        if V[k][0]==V['N'][0] and k in {r[0] for r in ST['L']}:V[k]={'K':('am_liam',1.1,1.2,'en-us'),'P':('af_sarah',1.08,1.18,'en-us'),'M':('af_sarah',1.0,1.0,'en-us'),'D':('am_michael',1.0,.96,'en-us'),'G':('bf_isabella',.95,.92,'en-gb'),'B':('bm_lewis',1.05,.96,'en-gb'),'Y':('am_onyx',1.05,1.0,'en-us')}[k] # nobody in a story sounds like its teller
    t=.1;tl=[];buf=[];bad=[];ODD=[]
    TO=(ST['meta'].get('tones') or '').split();assert not TO or len(TO)==len(ST['L']),f'{n}: {len(TO)} tones for {len(ST["L"])} lines'
    for i,row in enumerate(ST['L']):
        v,tx=row[0],row[1];gap=row[2] if len(row)>2 and row[2] is not None else .16;tone=row[3] if len(row)>3 else TO[i] if TO and TO[i]!='-' else None;(vo,sp,pi,lg),gn,br=toned(V[v],tone) if tone else (V[v],1,0);pa={};W=[]
        for w in tx.split():
            if w[0]=='{':pa[len(W)-1]=float(w[1:-1])
            else:W.append(w)
        a,err,heard,unk=say(' '.join(W),vo,sp,pi,lg,tone)
        if err>.04 or unk:ODD.append((i,' '.join(W),heard,unk))
        e=np.abs(a);ix=np.where(e>.02*e.max())[0];a=a[max(0,ix[0]-600):ix[-1]+2000].copy();a[-1200:]*=np.linspace(1,0,1200);a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.16
        if br:a=a+br*sosfilt(HP,a)
        a=np.clip(a*gn,-.98,.98)
        s,miss,hy=align(a,W)
        if miss:bad.append((i,miss,hy))
        H=240;en=np.array([np.sqrt(np.mean(a[k:k+H]**2)) for k in range(0,len(a),H)])
        for k in sorted(pa,reverse=True):
            c=int(s[k+1]*SR/H) if k+1<len(s) else len(en);lo=max(0,c-70);z=lo+int(np.argmin(np.convolve(en,np.ones(9)/9,'same')[lo:c+6]));a=np.concatenate([a[:z*H],np.zeros(int(pa[k]*SR)),a[z*H:]]);s=[x+pa[k] if q>k else x for q,x in enumerate(s)]
        d=len(a)/SR;tl.append(dict(i=i,v=v,s=round(t,3),e=round(t+d,3),w=[[w,round(t+s[q],3)] for q,w in enumerate(W)]));buf.append((t,a));t+=d+gap
    D=round((t+ST['meta'].get('tail',.6))*30)/30;x=np.zeros(int(D*SR)+SR)
    for q,a in buf:x[int(q*SR):int(q*SR)+len(a)]+=a
    np.save(f'st/{n}.vo.npy',x[:int(D*SR)]);json.dump(dict(dur=D,lines=tl,meta=ST['meta'],sfx=ST['sfx']),open(f'st/{n}.tl.json','w'));print(n,'dur',D,'words',sum(len(l['w']) for l in tl),'check',bad)
    print('SOUNDS WRONG?',ODD or 'nothing')
