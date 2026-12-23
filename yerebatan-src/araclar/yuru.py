# gercek kullanim: masaustu klavye, telefon joystick; yol sinirlari ve ulasilabilirlik
import asyncio
from playwright.async_api import async_playwright
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=A); g=await b.new_page(viewport={'width':640,'height':400}); E=[]
        g.on('pageerror',lambda e:E.append(str(e)[:300])); g.on('console',lambda m:E.append(m.text[:300]) if m.type=='error' else None)
        await g.goto('http://localhost:8770/'); await g.wait_for_function('window.__yb&&__yb.hazir',timeout=90000); await g.wait_for_timeout(3000)
        k=lambda:g.evaluate('[__yb.K.position.x,__yb.K.position.y,__yb.K.position.z].map(v=>+v.toFixed(2))'); a=await k()
        await g.keyboard.down('KeyW'); await g.wait_for_timeout(6000); await g.keyboard.up('KeyW'); print('klavye',a,'->',await k())
        await g.mouse.move(300,200); await g.mouse.down(); await g.mouse.move(420,200,steps=4); await g.mouse.up(); print('bakis',await g.evaluate('__yb.K.rotation.y'))
        # yol agi tek parca mi, Medusa ve gozyasi onune varilabiliyor mu
        print(await g.evaluate('''()=>{const s=.25,q=[[-58.4,0]],G=new Set(),key=(x,z)=>Math.round(x/s)+','+Math.round(z/s);G.add(key(...q[0]));while(q.length){const [x,z]=q.pop();for(const [a,b] of [[s,0],[-s,0],[0,s],[0,-s]]){const X=x+a,Z=z+b,k=key(X,Z);if(!G.has(k)&&__yb.yol(X,Z)){G.add(k);q.push([X,Z]);}}}let T=0;for(let x=-69;x<69;x+=s)for(let z=-32;z<32;z+=s)if(__yb.yol(x,z))T++;
          const yakin=(x,z)=>{let m=99;for(const k of G){const [a,b]=k.split(',').map(v=>v*s);m=Math.min(m,Math.hypot(a-x,b-z));}return +m.toFixed(2);};const K=[];for(let x=-69;x<69;x+=s)for(let z=-32;z<32;z+=s){const X=-58.4+Math.round((x+58.4)/s)*s,Z=Math.round(z/s)*s;if(__yb.yol(X,Z)&&!G.has(key(X,Z)))K.push([+X.toFixed(1),+Z.toFixed(1)]);}return {ada:K.length,adaOrnek:K.filter((_,i)=>i%Math.ceil(K.length/6)===0),ulasilan:G.size,toplam:T,medusa1:yakin(65.75,-12.18),medusa2:yakin(65.75,-7.3),gozyasi:yakin(17.05,7.3),cikis:yakin(-68,17),giris:yakin(-64,-24),merdiven:__yb.yol(-67.5,-22)}}'''))
        for i in range(5): await g.click('#isik'); print(await g.inner_text('#isik'),end=' | ')
        await g.click('#dil'); print(await g.inner_text('#isik')); print('hata',E); await g.close()
        c=await b.new_context(**{**p.devices['iPhone 14']}); t=await c.new_page(); t.on('pageerror',lambda e:print('TEL HATA',str(e)[:300])); await t.goto('http://localhost:8770/'); await t.wait_for_function('window.__yb&&__yb.hazir',timeout=90000); await t.wait_for_timeout(4000)
        x0=await t.evaluate('__yb.K.position.x'); J=await t.locator('#joy').bounding_box(); cx,cy=J['x']+62,J['y']+62
        await t.evaluate('([x,y])=>{const j=document.getElementById("joy");j.setPointerCapture=()=>{};const e=(n,y)=>j.dispatchEvent(new PointerEvent(n,{pointerId:5,clientX:x,clientY:y,bubbles:true}));e("pointerdown",y);e("pointermove",y-45);}',[cx,cy]); await t.wait_for_timeout(5000)
        print('telefon',x0,'->',await t.evaluate('__yb.K.position.x')); await t.screenshot(path='c_tel.jpg',type='jpeg',quality=85); await b.close()
asyncio.run(main())
