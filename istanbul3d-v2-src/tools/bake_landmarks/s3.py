import asyncio, json, base64, numpy as np, pickle, time
from playwright.async_api import async_playwright
X0,Z0,W,D,PX=-6300,-3900,12800,9700,2
F=np.load('F.npy'); MH,MW=F.shape; H=750
stops=[]
for sz in range(Z0+H,Z0+D+H,2*H):
    for sx in range(X0+H,X0+W+H,2*H):
        sub=F[max(0,(sz-H-Z0)//PX):(sz+H-Z0)//PX, max(0,(sx-H-X0)//PX):(sx+H-X0)//PX]
        if sub.any(): stops.append((sx,sz,int(sub.sum())))
print(len(stops),'stops')
bits=np.packbits(F.reshape(-1),bitorder='little'); s=base64.b64encode(bits.tobytes()).decode()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg=await b.new_page(viewport={"width":480,"height":320})
        await pg.goto("http://localhost:8771/istanbul3d/?nofree&boats=0&perf=0",timeout=120000)
        await pg.wait_for_function("window.__map&&window.__map.__ready",timeout=300000,polling=2000)
        await pg.wait_for_timeout(30000)
        await pg.evaluate(open('page.js').read())
        print(await pg.evaluate("([s,a,b,c,d,e])=>__X.setMask(s,a,b,c,d,e)",[s,X0,Z0,MW,MH,PX]))
        out=[]
        for sx,sz,n in stops:
            t=time.time(); await pg.evaluate(f"__X.cam({sx},{sz})"); await pg.wait_for_timeout(7000)
            r=await pg.evaluate(f"__X.generic({sx},{sz},{H})")
            if r['n']:
                out.append((np.frombuffer(base64.b64decode(r['pos']),dtype=np.float32).reshape(-1,9).copy(),np.frombuffer(base64.b64decode(r['col']),dtype=np.uint8).reshape(-1,9).copy()))
            print(sx,sz,n,r['n'],r['used'],'%.0fs'%(time.time()-t),flush=True)
        pickle.dump(out,open('generic.pkl','wb'))
        await b.close()
asyncio.run(main())
