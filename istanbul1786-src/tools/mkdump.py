import re,json
s=open('/tmp/v/istanbul_1786_3d.html',encoding='utf-8').read()
m=re.search(r'(<script id="kdata"[^>]*>)(.*?)(</script>)',s,re.S);d=json.loads(m.group(2))
d['houses']=d['houses'][:2]
for k in ('ywalls','yards','trees','gardens','bostan','bostan_rows'): d[k]=[]
if 'topkapi' in d: d['topkapi']['cyp']=[]
s=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+s[m.end(2):]
s=re.sub(r'<script[^>]*goatcounter[^>]*>.*?</script>','',s,flags=re.S)
open('dump/old.html','w',encoding='utf-8').write(s)
