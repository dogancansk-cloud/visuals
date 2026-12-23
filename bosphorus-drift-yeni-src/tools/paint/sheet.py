import sys,glob,os
from PIL import Image
src,out,S,c=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); fs=sorted(sum([glob.glob(os.path.join(src,x)) for x in (sys.argv[5:] or ['*.webp'])],[])); r=(len(fs)+c-1)//c
m=Image.new('RGB',(S*c,S*r),(40,40,60))
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB'); k=min((S-6)/im.width,(S-6)/im.height); im=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS); m.paste(im,((i%c)*S,(i//c)*S))
m.save(out,quality=88)
