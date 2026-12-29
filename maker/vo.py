import sys,json,re,difflib,subprocess,os,numpy as np,sherpa_onnx
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
os.chdir('/home/claude/ten');T='/home/claude/tts/';P=T+'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/';SR=48000
K=Kokoro(T+'kokoro-v1.0.onnx',T+'voices-v1.0.bin')
A=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=P+'encoder.int8.onnx',decoder=P+'decoder.int8.onnx',joiner=P+'joiner.int8.onnx',tokens=P+'tokens.txt',num_threads=2,model_type='nemo_transducer')
VO={'M':('af_sarah',1.0,1.0,'en-us'),'D':('am_onyx',1.05,1.0,'en-us'),'G':('bf_emma',.95,.96,'en-gb'),'K':('am_puck',1.1,1.24,'en-us'),'P':('af_bella',1.08,1.16,'en-us'),'B':('bm_george',1.15,1.0,'en-gb'),'Y':('am_michael',1.0,.92,'en-us')}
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
    ST=json.loads(subprocess.check_output(['node','-e',f"import('./st/{n}.js').then(m=>console.log(JSON.stringify({{L:m.L,meta:m.meta,sfx:m.sfx||[]}})))"]));sp0,pi0=ST['meta'].get('nar',[1.14,1.1]);V={**VO,'N':('am_fenrir',sp0,pi0,'en-us')}
    t=.1;tl=[];buf=[];bad=[]
    for i,row in enumerate(ST['L']):
        v,tx=row[0],row[1];gap=row[2] if len(row)>2 else .16;vo,sp,pi,lg=V[v];pa={};W=[]
        for w in tx.split():
            if w[0]=='{':pa[len(W)-1]=float(w[1:-1])
            else:W.append(w)
        a,_=K.create(' '.join(W),voice=vo,speed=sp/pi,lang=lg);a=resample_poly(a,200,round(100*pi));e=np.abs(a);ix=np.where(e>.02*e.max())[0];a=a[max(0,ix[0]-600):ix[-1]+2000].copy();a[-1200:]*=np.linspace(1,0,1200);a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.16
        s,miss,hy=align(a,W)
        if miss:bad.append((i,miss,hy))
        H=240;en=np.array([np.sqrt(np.mean(a[k:k+H]**2)) for k in range(0,len(a),H)])
        for k in sorted(pa,reverse=True):
            c=int(s[k+1]*SR/H) if k+1<len(s) else len(en);lo=max(0,c-70);z=lo+int(np.argmin(np.convolve(en,np.ones(9)/9,'same')[lo:c+6]));a=np.concatenate([a[:z*H],np.zeros(int(pa[k]*SR)),a[z*H:]]);s=[x+pa[k] if q>k else x for q,x in enumerate(s)]
        d=len(a)/SR;tl.append(dict(i=i,v=v,s=round(t,3),e=round(t+d,3),w=[[w,round(t+s[q],3)] for q,w in enumerate(W)]));buf.append((t,a));t+=d+gap
    D=round((t+ST['meta'].get('tail',.6))*30)/30;x=np.zeros(int(D*SR)+SR)
    for q,a in buf:x[int(q*SR):int(q*SR)+len(a)]+=a
    np.save(f'st/{n}.vo.npy',x[:int(D*SR)]);json.dump(dict(dur=D,lines=tl,meta=ST['meta'],sfx=ST['sfx']),open(f'st/{n}.tl.json','w'));print(n,'dur',D,'words',sum(len(l['w']) for l in tl),'check',bad)
