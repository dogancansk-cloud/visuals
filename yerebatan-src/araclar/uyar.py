# kisilmis tarayicida (cok yavas yazilim karti) cozunurluk kararini ve hatasiz calismayi dener
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=await b.new_page(viewport={'width':480,'height':300})
        g.on('pageerror',lambda e:print('HATA',str(e)[:300])); 
        # kilitli 30 kare benzetimi: cizimi bosalt, rAF'i 33 ms'ye sabitle
        await g.add_init_script("window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),KARE)".replace('KARE','(window.__k||33)'))
        await g.goto('http://localhost:8770/?v=2'); await g.wait_for_function('window.__yb&&__yb.hazir',timeout=90000); await g.evaluate("__yb.R.render=()=>{}")
        a=await g.evaluate('__yb.R.getPixelRatio()'); await g.wait_for_timeout(9000); print('30 kareye kilitli: oran',a,'->',await g.evaluate('__yb.R.getPixelRatio()'))
        await g.evaluate('window.__k=80'); await g.wait_for_timeout(12000); print('12 kareye kisilmis: oran ->',await g.evaluate('__yb.R.getPixelRatio()')); await b.close()
asyncio.run(main())
