import asyncio,sys,json
from playwright.async_api import async_playwright
# kullanım: shot.py önek genişlik yükseklik "ad=x,y,z,tx,ty,tz[&src=1]" ...
async def main():
    pre,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
        for a in sys.argv[4:]:
            n,c=a.split('=',1);pg=await b.new_page(viewport={'width':w,'height':h})
            pg.on('pageerror',lambda e:print('HATA',str(e)[:300]));pg.on('console',lambda m:print('konsol',m.type,m.text[:200]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'GL Driver' not in m.text else None)
            await pg.goto('http://localhost:8791/'+('?cam='+c if c else ''),wait_until='domcontentloaded')
            try: await pg.wait_for_function('window.__map&&window.__map.__ready',timeout=150000)
            except Exception as e: print(n,'hazir degil',str(e)[:80])
            await pg.wait_for_timeout(6000)
            print(n,await pg.evaluate("(()=>{const M=window.__map;M.__renderer.info.autoReset=true;M.__renderer.render(M.__scene,M.__camera);return JSON.stringify({kare:M.__renderer.info.render.triangles,cizim:M.__renderer.info.render.calls,toplam:Math.round(M.__stats.tris),ilk:M.__firstMs})})()"))
            await pg.screenshot(path=f'{pre}_{n}.png',timeout=90000);await pg.close()
        await b.close()
asyncio.run(main())
