import asyncio, json, base64, numpy as np, pickle
from playwright.async_api import async_playwright
X0,Z0,NX,NZ,STEP=-6300,-3900,513,389,25
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg=await b.new_page(viewport={"width":480,"height":320})
        await pg.goto("http://localhost:8771/istanbul3d/?nofree&boats=0&perf=0",timeout=120000)
        await pg.wait_for_function("window.__map&&window.__map.__ready",timeout=300000,polling=2000)
        await pg.wait_for_timeout(30000)
        print(await pg.evaluate(open('page.js').read()))
        L=await pg.evaluate("__X.list()"); print(len(L))
        g=np.frombuffer(base64.b64decode(await pg.evaluate(f"__X.ground({X0},{Z0},{NX},{NZ},{STEP})")),dtype=np.float32).reshape(NZ,NX)
        np.save('oldground.npy',g)
        out=[]
        for e in L:
            r=await pg.evaluate(f"__X.whole({e['i']})")
            if not r['n']: continue
            pos=np.frombuffer(base64.b64decode(r['pos']),dtype=np.float32).reshape(-1,9); col=np.frombuffer(base64.b64decode(r['col']),dtype=np.uint8).reshape(-1,9)
            out.append((e,pos,col))
        pickle.dump(out,open('whole.pkl','wb'))
        import collections
        c=collections.Counter()
        for e,pos,col in out: c[(e['c'],e['name'])]+=len(pos)
        print(c, sum(c.values()))
        labs=await pg.evaluate("window.__map.__labels.map(l=>[l.el.textContent,l.p.x,l.p.z,l.el.classList.contains('area')])")
        json.dump(labs,open('labels.json','w'),ensure_ascii=False)
        await b.close()
asyncio.run(main())
