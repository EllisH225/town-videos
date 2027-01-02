# meta from parts2/NAME.M (js object body) + script
import sys,json
n=sys.argv[1];J=json.load(open(f'parts2/{n}.J'))
open(f'parts2/{n}.L','w').write(f"// {J['title']}\nexport const meta={{look:'cine',title:{json.dumps(J['title'])},who:{json.dumps(J['who'])},narr:'{J['narr']}',tones:'{J['tones']}',nar:[1.1,1.02],tail:1,\n"+open(f'parts2/{n}.M').read().strip()+"};\n"+open(f'parts2/{n}.V').read()+open(f'parts2/{n}.X').read())
