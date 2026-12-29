# re-render only some shots of a finished video and splice them in: patch.py name out ranges
import sys,subprocess,re,json,os
n,out,spec=sys.argv[1:4];os.chdir('/home/claude/ten');env=dict(os.environ,ST=n)
durs=json.loads(open(f'st/{n}.T.json').read());T=[0]
for d in durs:T.append(T[-1]+d)
NF=round(json.load(open(f'st/{n}.tl.json'))['dur']*30)
rs=[]
for p in spec.split(','):
    a,b=(p.split('-')+[p])[:2];import math
    rs.append((math.ceil(T[int(a)]*30-1e-6),min(NF,math.ceil(T[int(b)+1]*30-1e-6))))
jobs=[(a,b) for a,b in rs];run=[]
def go(w):
    for a,b in w:subprocess.run(['python3','render.py','r',str(a),str(b)],env=env,check=True)
import threading
w=[[],[]];ln=[0,0]
for a,b in sorted(jobs,key=lambda r:r[0]-r[1]):
    k=0 if ln[0]<=ln[1] else 1;w[k].append((a,b));ln[k]+=b-a
th=[threading.Thread(target=go,args=(x,)) for x in w];[t.start() for t in th];[t.join() for t in th]
inp=['-i',f'out/{out}.mp4'];f='';lab='';pos=0;c=0
def seg(src,a,b):
    global f,lab,c
    f+=f'[{src}:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[s{c}];';lab+=f'[s{c}]';c+=1
for i,(a,b) in enumerate(rs):
    if a>pos:seg(0,pos,a)
    inp+=['-i',f'seg/{n}_{a:04d}.mp4'];seg(i+1,0,b-a);pos=b
if pos<NF:seg(0,pos,NF)
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-i',f'st/{n}.wav','-filter_complex',f+lab+f'concat=n={c}:v=1[v]','-map','[v]','-map',f'{len(rs)+1}:a','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart',f'out/tmp_{out}.mp4'],check=True)
os.rename(f'out/tmp_{out}.mp4',f'out/{out}.mp4');open('done.log','a').write(f'{n} patched\n')
