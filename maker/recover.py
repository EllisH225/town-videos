# Put a new cover on a finished video without drawing it again: recover.py STORY FILE.mp4
# Draws frame 0 from st/STORY.js, swaps it in for the first two frames, re-encodes only up to the next keyframe.
import sys,os,subprocess as S
st,f=sys.argv[1:3];W='/home/claude/ten';os.chdir(W);r=lambda c:S.run(c,shell=True,check=True,capture_output=True,text=True).stdout
f=os.path.abspath(os.path.join(os.environ.get('FROM',W),f));os.environ['ST']=st
r('python3 render.py s 0');pic=f'sh_{st}/00.00.jpg';t=f'/tmp/rc_{st}';r(f'rm -rf {t};mkdir {t}')
keys=[float(l.split(',')[0]) for l in r(f"ffprobe -v error -select_streams v -show_entries packet=pts_time,flags -of csv=p=0 '{f}'").split() if 'K' in l]
k=next(x for x in sorted(keys) if x>.1);n=round(k*30)
enc='-c:v libx264 -preset veryfast -crf 21 -maxrate 4200k -bufsize 8400k -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709'
r(f"ffmpeg -y -v error -i '{f}' -loop 1 -framerate 30 -t 1 -i {pic} -filter_complex \"[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[c];[0:v][c]overlay=enable='lt(n,2)':eof_action=pass,format=yuv420p[v]\" -map '[v]' -an -frames:v {n} {enc} {t}/a.mp4")
r(f"ffmpeg -y -v error -ss {k+.001} -i '{f}' -map 0:v -c copy -an -avoid_negative_ts make_zero {t}/b.mp4")
X=lambda p:r(f"ffprobe -v error -select_streams v -show_data -show_entries stream=extradata -of default=nk=1:nw=1 '{p}'").strip()
assert X(f'{t}/a.mp4')==X(f),'encoder settings differ from the finished file: render it again instead'
open(f'{t}/l.txt','w').write(f"file '{t}/a.mp4'\nduration {n/30:.6f}\nfile '{t}/b.mp4'\n")
r(f"ffmpeg -y -v error -f concat -safe 0 -i {t}/l.txt -i '{f}' -map 0:v -map 1:a -c copy -movflags +faststart {t}/o.mp4")
c=lambda p:int(r(f"ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 '{p}'").strip().strip(','))
a,b=c(f),c(f'{t}/o.mp4');e=S.run(f'ffmpeg -v error -i {t}/o.mp4 -f null -',shell=True,capture_output=True,text=True).stderr
P=sorted(float(x.strip(',')) for x in r(f"ffprobe -v error -select_streams v -show_entries packet=pts_time -of csv=p=0 {t}/o.mp4").split());gap=max(abs(y-x-1/30) for x,y in zip(P,P[1:]))
assert a==b and not e and gap<.002,(a,b,gap,e[:300])
p=r(f"ffmpeg -v info -i '{f}' -i {t}/o.mp4 -lavfi \"[0:v]select='not(mod(n,97))*gt(n,1)'[x];[1:v]select='not(mod(n,97))*gt(n,1)'[y];[x][y]psnr\" -f null - 2>&1 | grep -o 'min:[0-9.inf]*'")
r(f"cp {t}/o.mp4 '{f}.new' && mv '{f}.new' '{f}'")
print('new cover on',os.path.basename(f),n,'frames redone of',b,'| rest matches, lowest PSNR',p.strip())
