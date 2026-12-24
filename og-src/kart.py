"""Link paylaşma görseli (1200×630) üretir: üstte projeden kare, altta proje adı ve dogancansk.com.
Kullanım: python3 og-src/kart.py <kare.png> "<Proje adı>" <ad> [x y genişlik]     -> og/k/<ad>.jpg
Kare menüsüz ve 1200×490 oranında olsun; x y genişlik (0–1 arası oran) verilirse karenin o parçası kullanılır.
Görsel değişince YENİ bir dosya adı kullan (ör. topkapi-2): WhatsApp ve Instagram eski adı hafızasında tutar.
Sayfaya: og:title, og:description, og:url, og:image (https://dogancansk.com/visuals/og/k/<ad>.jpg), og:image:width 1200, og:image:height 630, twitter:card summary_large_image.
Gerekenler: pillow, playwright (chromium), Inter Display yazı tipi."""
import sys,io,base64
from PIL import Image
from playwright.sync_api import sync_playwright
kare,ad,dosya=sys.argv[1:4];x,y,w=map(float,sys.argv[4:7]) if len(sys.argv)>4 else (0,0,1)
im=Image.open(kare).convert('RGB');W=w*im.width;H=W*490/1200;X=x*im.width;Y=min(y*im.height,im.height-H)
assert Y>=0,'kare bu genişlik için kısa'
im=im.crop((round(X),round(Y),round(X+W),round(Y+H))).resize((2400,980),Image.LANCZOS);b=io.BytesIO();im.save(b,'JPEG',quality=95)
CSS="*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#141c30;font-family:'Inter Display',Inter,sans-serif;overflow:hidden}.i{display:block;width:1200px;height:490px}.b{height:140px;padding:0 44px;display:flex;align-items:center;justify-content:space-between;gap:30px;border-top:6px solid #c9a96e}.b b{color:#fff;font-weight:800;font-size:66px;letter-spacing:-.012em;white-space:nowrap;line-height:1}.b span{color:#c9a96e;font-weight:600;font-size:29px;white-space:nowrap}"
with sync_playwright() as p:
    t=p.chromium.launch();g=t.new_page(viewport={'width':1200,'height':630},device_scale_factor=2)
    g.set_content(f'<style>{CSS}</style><img class=i src="data:image/jpeg;base64,{base64.b64encode(b.getvalue()).decode()}"><div class=b><b>{ad}</b><span>dogancansk.com</span></div>')
    g.evaluate("()=>{const b=document.querySelector('b'),s=document.querySelector('span');let f=66;while(f>40&&b.offsetWidth+s.offsetWidth+30>1112)b.style.fontSize=--f+'px'}")
    o=Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1200,630),Image.LANCZOS);t.close()
q=88
while True:
    c=io.BytesIO();o.save(c,'JPEG',quality=q,optimize=True)
    if c.tell()<290000 or q<60:break
    q-=4
open(f'og/k/{dosya}.jpg','wb').write(c.getvalue());print(f'og/k/{dosya}.jpg',c.tell()//1024,'KB')
