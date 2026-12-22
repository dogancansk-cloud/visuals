"""ISONBURG derleme: python3 build.py  (görseller değiştiyse önce: python3 art/build_atlas.py)
js/*.js + page.html + out/atlas.png -> ../isonburg/index.html (tek dosya)"""
import base64,glob,os
H=os.path.dirname(os.path.abspath(__file__)); R=lambda p: open(os.path.join(H,p),encoding='utf-8').read()
js='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(H,'js','*.js'))))
at='var ATLAS='+R('out/atlas.json')+';\nvar ATLAS_SRC="data:image/png;base64,'+base64.b64encode(open(os.path.join(H,'out','atlas.png'),'rb').read()).decode()+'";\n'
out=R('page.html').replace('/*JS*/',at+js); p=os.path.join(H,'..','isonburg','index.html'); open(p,'w',encoding='utf-8').write(out); print(len(out)//1024,'KB')
