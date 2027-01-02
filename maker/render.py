import sys,base64,subprocess,threading,http.server,functools,os,time
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='/home/claude/ten'));threading.Thread(target=srv.serve_forever,daemon=True).start()
PAGE=os.environ.get('PAGE','index.html');mode=sys.argv[1];SD='sh_'+os.environ['ST']
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':1080,'height':1920});g.on('console',lambda m:print(m.text) if m.type=='error' else 0);g.on('pageerror',lambda e:print('ERR',e,(e.stack or '')[:500]))
    g.goto(f'http://127.0.0.1:{srv.server_port}/index.html?s={os.environ["ST"]}');g.wait_for_function('window.ready',timeout=60000)
    def fr(t):return base64.b64decode(g.evaluate("t=>{frame(t);return document.getElementById('o').toDataURL('image/jpeg',.93).split(',')[1]}",t))
    if mode=='p':
        for t in sys.argv[2:]:print(g.evaluate('t=>prof(t)',float(t)))
    elif mode=='m':
        T=g.evaluate('SHT');D=g.evaluate('DUR');E=T[1:]+[D];import json;json.dump([q-a for a,q in zip(T,E)],open(f'st/{os.environ["ST"]}.T.json','w'));pos=float(sys.argv[2]);os.makedirs(SD,exist_ok=True);[os.remove(SD+'/'+f) for f in os.listdir(SD)];s=time.time()
        for a,q in zip(T,E):
            t=a+(q-a)*pos;open(f'{SD}/{t:06.2f}.jpg','wb').write(fr(t))
        print(len(T),'shots  s/frame',(time.time()-s)/len(T));print([round(q-a,2) for a,q in zip(T,E)])
    elif mode=='s':
        os.makedirs(SD,exist_ok=True);s=time.time()
        for f in os.listdir(SD):os.remove(SD+'/'+f)
        for t in sys.argv[2:]:open(f'{SD}/{float(t):05.2f}.jpg','wb').write(fr(float(t)))
        print('s/frame',(time.time()-s)/len(sys.argv[2:]))
    else:
        a,z=int(sys.argv[2]),int(sys.argv[3]);out=f'{os.environ["ST"]}_{a:04d}.mp4'
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','19','-maxrate','4500k','-bufsize','9000k','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','seg/tmp_'+out],stdin=subprocess.PIPE)
        for i in range(a,z):ff.stdin.write(fr(i/30))
        ff.stdin.close();assert ff.wait()==0;os.rename('seg/tmp_'+out,'seg/'+out)
    b.close()
