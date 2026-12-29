import sys,json
f=sys.argv[1];rs=json.load(sys.stdin);s=open(f).read()
for a,b in rs:
    if s.count(a)!=1:print('COUNT',s.count(a),a[:90])
    s=s.replace(a,b,1)
open(f,'w').write(s)
