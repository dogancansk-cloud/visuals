import asyncio,base64,json,numpy as np,pickle,http.server,threading,os
from playwright.async_api import async_playwright
R='/home/claude/visuals'
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(s,p):
        p=p.split('?')[0];return '/tmp/claude-0/s/707837718503/scratchpad/yapi'+p[4:] if p.startswith('/__y/') else R+p
    def log_message(s,*a): pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8796),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None)
        await pg.goto('http://127.0.0.1:8796/__y/dump.html');await pg.wait_for_function('window.done',timeout=60000);print(await pg.evaluate('window.err'))
        o=await pg.evaluate('window.out');w=await pg.evaluate('window.W');f=lambda s,t:np.frombuffer(base64.b64decode(s),t);D={}
        for k,d in o.items(): D[k]=dict(p=f(d['p'],'<f4').reshape(-1,3),c=f(d['c'],'u1').reshape(-1,3),i=(f(d['i'],'<u4') if d['i'] else np.arange(d['n'])).reshape(-1,3))
        pickle.dump((D,w),open('gen/yapi.pkl','wb'));await b.close()
        print(len(D),'ucgen',sum(len(d['i']) for d in D.values()));print({k:len(d['i']) for k,d in D.items()})
asyncio.run(main())
