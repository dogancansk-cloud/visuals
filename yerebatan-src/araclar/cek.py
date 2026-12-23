# cek.py ad:x,z,yaw,pitch,fov,goz[,isik] ... : belirli noktalardan goruntu alir
import sys,asyncio
from playwright.async_api import async_playwright
W,H=(int(v) for v in (sys.argv[1].split('x')))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        g=await b.new_page(viewport={'width':W,'height':H}); g.on('console',lambda m:print('C',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); g.on('pageerror',lambda e:print('HATA',str(e)[:600]))
        await g.goto('http://localhost:8770/?test',wait_until='load'); await g.wait_for_function('window.__yb&&window.__yb.hazir',timeout=100000)
        await g.add_style_tag(content='#vback,#ust,#ipucu,#joy,#yuk{display:none!important}')
        for a in sys.argv[2:]:
            ad,v=a.split(':'); v=v.split(','); i=int(v[6]) if len(v)>6 else 0
            print(ad,await g.evaluate(f"(__yb.kur({i},{i},0),__yb.git({','.join(v[:6])}))")); await g.screenshot(path=f'c_{ad}.jpg',type='jpeg',quality=88)
        await b.close()
asyncio.run(main())
