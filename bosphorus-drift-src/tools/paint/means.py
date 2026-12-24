import cv2,glob,os,re
d={}
for f in sorted(glob.glob('assets/tex/*.webp')):
    n=os.path.basename(f)[:-5]; i=cv2.imread(f)[...,::-1]/255.
    if n in('tiles','plaster','leaves','wood','stone','fur','bark','pave','grass','dirt','brick','iznik'):
        l=i if n=='fur' else i**2.2; d[n]=round(float((l@[.3,.59,.11]).mean()),4)
s=open('src/look.ts').read(); s=re.sub(r"(MEAN: Record<string, number> = )\{.*?\};",lambda m:m.group(1)+'{ '+', '.join(f'{k}: {v}' for k,v in d.items())+' };',s); open('src/look.ts','w').write(s); print(d)
