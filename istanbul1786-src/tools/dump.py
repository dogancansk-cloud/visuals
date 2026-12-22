import asyncio,base64,json,numpy as np
from playwright.async_api import async_playwright
JS='''()=>{const out=[];let i=0;window.__list=[];window.__scene.updateMatrixWorld(true);window.__scene.traverse(o=>{if(!o.isMesh)return;const g=o.geometry,n=g.attributes.position.count;const mt=Array.isArray(o.material)?'arr':(o.material.vertexColors?'vc':'col:'+(o.material.color?o.material.color.getHexString():''))+(o.material.customProgramCacheKey?(''+o.material.customProgramCacheKey()).slice(0,20):'')+(o.material.polygonOffset?'|po':'');window.__list.push(o);out.push([i++,n,g.index?g.index.count:0,mt,o.isInstancedMesh?o.count:0,o.castShadow])});return out}'''
GET='''(i)=>{const o=window.__list[i],g=o.geometry,p=g.attributes.position,c=g.attributes.color;const b=(a)=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let k=0;k<u.length;k+=32768)s+=String.fromCharCode.apply(null,u.subarray(k,k+32768));return btoa(s)};
 const e=o.matrixWorld.elements,P=new Float32Array(p.count*3);for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k);P[3*k]=e[0]*x+e[4]*y+e[8]*z+e[12];P[3*k+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[3*k+2]=e[2]*x+e[6]*y+e[10]*z+e[14];}
 let C=null;if(c){C=new Float32Array(p.count*3);for(let k=0;k<p.count;k++){C[3*k]=c.getX(k);C[3*k+1]=c.getY(k);C[3*k+2]=c.getZ(k);}}else{const m=Array.isArray(o.material)?o.material[0]:o.material;C=new Float32Array([m.color.r,m.color.g,m.color.b]);}
 let I=g.index?new Uint32Array(g.index.array):null;return {p:b(P),c:b(C),i:I?b(I):null,n:p.count}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':300,'height':200});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
        await pg.goto('file:///tmp/claude-0/s/707837718503/scratchpad/dump/old.html?debug=1',wait_until='domcontentloaded',timeout=120000)
        await pg.wait_for_function('window.STATS&&window.__scene',timeout=200000)
        L=await pg.evaluate(JS)
        for r in L: print(r)
        for r in L:
            if r[4] or r[1]<3: continue
            d=await pg.evaluate(GET,r[0]);f=lambda s,t:np.frombuffer(base64.b64decode(s),t)
            np.savez_compressed('dump/m%d.npz'%r[0],p=f(d['p'],'<f4').reshape(-1,3),c=f(d['c'],'<f4').reshape(-1,3),i=f(d['i'],'<u4') if d['i'] else np.arange(d['n']),mt=r[3])
        await b.close()
asyncio.run(main())
