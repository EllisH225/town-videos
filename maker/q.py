#!/usr/bin/env python3
"""The posting queue. It lives on the `videos` branch, which is always ONE commit (old videos disappear).
  q.py add DATE items.json   put a day's videos in the queue (items: [{"path","caption","title"}])
  q.py next                  print the next video to post, or NONE
  q.py posting FILE          mark it before calling TikTok
  q.py sent FILE APP ID      it is up on that app (tiktok, youtube, instagram); the file stays for the other apps
  q.py posted FILE [ID]      mark it done and delete the video file: only when every app has had its turn
  q.py ready FILE            put it back (only when you have checked it did NOT go out)
  q.py failed FILE "why"     give up on it
  q.py swap FILE NEW.mp4     replace a waiting video with a better version, same place in the queue
  q.py first FILE            make a waiting video the next one to go out
  q.py drop FILE             take it out of the queue unposted
  q.py caption FILE "text"   change the caption of a video that is still waiting
Videos of 61 seconds or less are refused: Ellis wants every video over a minute.
  q.py show                  print the whole queue"""
import sys,json,os,shutil,subprocess as sp,time
U='https://github.com/EllisH225/town-videos';D='/home/claude/town-queue';RAW='https://raw.githubusercontent.com/EllisH225/town-videos/videos/'
def g(*a,ok=False):
    r=sp.run(['git','-c','user.name=Claude','-c','user.email=noreply@anthropic.com','-C',D,*a],capture_output=True,text=True)
    if r.returncode and not ok:sys.exit('git '+' '.join(a)+': '+r.stderr[-400:])
    return r
def fetch():
    if not os.path.isdir(D+'/.git'):
        r=sp.run(['git','clone','-q','--depth','1','--single-branch','-b','videos',U,D],capture_output=True,text=True)
        if r.returncode:
            if 'not found' not in r.stderr:sys.exit(r.stderr[-400:])
            os.makedirs(D,exist_ok=True);sp.run(['git','init','-q','-b','videos',D]);g('remote','add','origin',U)
    else:
        if g('fetch','-q','--depth','1','origin','videos',ok=True).returncode==0:g('reset','-q','--hard','FETCH_HEAD')
    p=D+'/queue.json';return json.load(open(p)) if os.path.exists(p) else {'items':[]}
def save(q,msg):
    json.dump(q,open(D+'/queue.json','w'),indent=1);shutil.copy(os.path.abspath(__file__),D+'/q.py') if os.path.abspath(__file__)!=D+'/q.py' else 0
    g('checkout','-q','--orphan','tmp');g('add','-A');g('commit','-qm',msg);g('branch','-M','videos')
    for k in range(3):
        r=g('push','-q','-f','origin','videos',ok=True)
        if r.returncode==0:return
        time.sleep(6)
    sys.exit('push failed: '+r.stderr[-300:])
def secs(p):
    return float(sp.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout or 0)
def find(q,f):
    for i in q['items']:
        if i['file']==f:return i
    sys.exit('no such file in the queue: '+f)
def yt(i):
    return {'youtube_title':i['title'][:90].strip()+' #shorts','youtube_description':i['caption']+'\n\nAn original cartoon story made with AI.'}
c=sys.argv[1];q=fetch()
if c=='add':
    keep=[i for i in q['items'] if i['status'] in('ready','posting')];done=[i for i in q['items'] if i['status'] not in('ready','posting')][-40:]
    for i in json.load(open(sys.argv[3])):
        f=f"{sys.argv[2]}_{os.path.basename(i['path'])}"
        if any(k['file']==f for k in q['items']):print('already there',f);continue
        d=secs(i['path'])
        if d<=61:print('REFUSED, only %.1f s:'%d,f);continue
        shutil.copy(i['path'],f'{D}/{f}');keep.append(dict(file=f,title=i['title'],caption=i['caption'],status='ready',added=sys.argv[2]))
    q['items']=done+keep;save(q,'Queue '+sys.argv[2]);print('queued; ready:',sum(i['status']=='ready' for i in q['items']))
elif c=='next':
    s=[i for i in q['items'] if i['status']=='posting']
    if s:print('CHECK FIRST: an earlier run stopped while posting',json.dumps(s))
    r=[i for i in q['items'] if i['status']=='ready'];print(json.dumps({**r[0],'video_url':RAW+r[0]['file'],**yt(r[0]),'left_after_this':len(r)-1},ensure_ascii=False,indent=1) if r else 'NONE')
elif c in('posting','ready','posted','failed'):
    i=find(q,sys.argv[2]);i['status']=c;i['at']=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())
    if len(sys.argv)>3:i['note']=sys.argv[3]
    if c in('posted','failed'):
        try:os.remove(f"{D}/{i['file']}")
        except FileNotFoundError:pass
    save(q,f"{c} {i['file']}");print(c,i['file'],'| ready left:',sum(k['status']=='ready' for k in q['items']))
elif c=='sent':
    i=find(q,sys.argv[2]);a=sys.argv[3];assert a in('tiktok','youtube','instagram'),'which app?'
    i.setdefault('sent',{})[a]=sys.argv[4];save(q,f"sent {a} {i['file']}");print(i['file'],'is up on',', '.join(i['sent']))
elif c=='caption':
    i=find(q,sys.argv[2]);assert i['status']=='ready','already going out';i['caption']=sys.argv[3];save(q,'caption '+i['file']);print('caption changed',i['file'],len(i['caption']),'characters')
elif c=='first':
    i=find(q,sys.argv[2]);assert i['status']=='ready','already going out';q['items'].remove(i);n=next((k for k,v in enumerate(q['items']) if v['status']=='ready'),len(q['items']));q['items'].insert(n,i);save(q,'first '+i['file']);print('next out:',i['file'])
elif c=='swap':
    i=find(q,sys.argv[2]);assert i['status']=='ready','already going out';d=secs(sys.argv[3]);assert d>61,'too short: %.1f s'%d
    shutil.copy(sys.argv[3],f"{D}/{i['file']}");save(q,'swap '+i['file']);print('swapped',i['file'],'%.1f s'%d)
elif c=='drop':
    i=find(q,sys.argv[2]);q['items'].remove(i)
    try:os.remove(f"{D}/{i['file']}")
    except FileNotFoundError:pass
    save(q,'drop '+i['file']);print('dropped',i['file'],'| ready left:',sum(k['status']=='ready' for k in q['items']))
else:print(json.dumps(q,ensure_ascii=False,indent=1))
