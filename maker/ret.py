# Where people leave: ret.py retention.json [names.json]
# retention.json = Windsor get_data result with video_id, video_view_retention_second, video_view_retention_percentage
# names.json (optional) = get_data result with video_id, video_caption, video_views_count, video_create_datetime
import json,sys,collections
rows=lambda p:(lambda d:d['data'] if isinstance(d,dict) else d)(json.load(open(p)))
R=collections.defaultdict(dict);N={}
for r in rows(sys.argv[1]):
    s,p=r.get('video_view_retention_second'),r.get('video_view_retention_percentage')
    if s is not None and p is not None:R[r['video_id']][int(float(s))]=p
if len(sys.argv)>2:
    for r in rows(sys.argv[2]):N[r['video_id']]=((r.get('video_create_datetime') or '')[5:16],int(r.get('video_views_count') or 0),(r.get('video_caption') or '')[:44].replace('\n',' '))
S=[1,2,3,5,10,20,30,60]
print('still watching at (s):',*['%4d'%s for s in S])
for v in sorted(R,key=lambda v:N.get(v,('',))[0]):
    n=N.get(v,(v,0,''));print('%-22s'%(n[0]+' '+str(n[1])+'v'),*['%4s'%('-' if s not in R[v] else round(100*R[v][s])) for s in S],' ',n[2])
three=[R[v][3] for v in R if 3 in R[v]]
if three:print('average left at 3 s: %d%% of viewers (%d videos)'%(round(100*sum(three)/len(three)),len(three)))
