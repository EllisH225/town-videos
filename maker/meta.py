# refresh meta (music, highlights) and sfx in st/NAME.tl.json after editing st/NAME.js, without re-recording the voices
import json,subprocess,sys
n=sys.argv[1];m=json.loads(subprocess.check_output(['node','-e',f"import('./st/{n}.js').then(m=>console.log(JSON.stringify({{m:m.meta,s:m.sfx||[]}})))"],cwd='/home/claude/ten'))
f=f'/home/claude/ten/st/{n}.tl.json';j=json.load(open(f));j['meta']=m['m'];j['sfx']=m['s'];json.dump(j,open(f,'w'));print('ok')
