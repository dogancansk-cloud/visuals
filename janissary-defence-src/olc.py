# Animasyon kutularını ölçer: her hareketin gerçek boyunu bulup js/2z_kutu.js dosyasına yazar.
# Karakter çizimi değişince: python3 build.py && python3 olc.py && python3 build.py
import json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
D=Path(__file__).parent
JS=r'''()=>{const A=__jd.ART,S=2,W=640,H=560,ox=320,oy=400,v=document.createElement('canvas');v.width=W*S;v.height=H*S;const c=v.getContext('2d',{willReadFrequently:true});
const m=fs=>{let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const f of fs){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,v.width,v.height);c.setTransform(S,0,0,S,ox*S,oy*S);c.save();f(c);c.restore();const q=c.getImageData(0,0,v.width,v.height).data;for(let y=0;y<v.height;y++)for(let x=0;x<v.width;x++)if(q[(y*v.width+x)*4+3]>6){if(x<a)a=x;if(x>d)d=x;if(y<b)b=y;if(y>e)e=y}}if(d<0)return null;a=a/S-ox;d=(d+1)/S-ox;b=b/S-oy;e=(e+1)/S-oy;const l=Math.ceil(-a+1.5),t=Math.ceil(-b+1.5);return[l,t,Math.ceil(d+1.5)+l,Math.ceil(e+1.5)+t]};
const N=(n,g)=>Array.from({length:n},(_,i)=>g(i)),T={w:i=>({w:i/16}),a:i=>({a:(i+.5)/14,v:0}),b:i=>({a:(i+.5)/14,v:1}),i:i=>({i:i/12}),c:i=>({c:i/8}),m:i=>({m:(i+.5)/18}),s:i=>({s:i/8}),t:i=>({t:1})},C={w:16,a:14,b:14,i:12,c:8,m:18,s:8,t:1};
const U={dav:'wabics',lag:'wabics',kos:'wabicms',kok:'wabics',cam:'wabicst',brt:'wabics',aga:'wabicms',yen1:'wabics',yen2:'wabics',yen3:'wabics',esk:'wabics',zir:'wabics',ota:'wabics',peh:'wabis',tep:'wabis',te2:'wabis',atl:'wabis',hrs:'w',koy:'wic',kad:'wic',bal:'ic',meh:'c',rid:'',esm:'wabic',bek:'wic',ker:'wic',coc:'wics',dgc:'wic',odu:'wic',dmr:'wic',esek:'wi',co2:'wics',dv0:'wi',dv1:'wi',dv2:'i'},o={};for(const k in A.LOOK)if(!U[k]&&!['atb','oku','topcu','usta','yen','meh'].includes(k))U[k]='wic';
for(const k in U){for(const t of U[k])o[k+t]=m(N(C[t],i=>c=>A.FN[k](c,T[t](i))));if(A.FALL[k])o[k+'f']=m(N(14,i=>c=>A.FALL[k](c,(i+.5)/14)))}
const g=[];for(const w of[0,A.TQ,A.GOLD]){for(const r of[-1,-.5,-.25,0,.25,.5,.75,1,1.25])for(const s of[.05,.15,.25,.35,.45,.55,.65,.75,.85,1])g.push(c=>A.archer(c,w,{r,s}));for(let i=0;i<8;i++)g.push(c=>A.archer(c,w,{c:i/8,r:0}));for(let i=0;i<10;i++)g.push(c=>A.archer(c,w,{r:.28,i:i/10}))}o.okcu=m(g);
o.topcu=m([...N(8,i=>c=>A.human(c,A.LOOK.topcu,{c:i/8})),...N(12,i=>c=>A.human(c,A.LOOK.topcu,{i:i/12})),c=>A.human(c,A.LOOK.topcu,{hd:[-9,-47,11,-47,2.9],e:1,k:.3,nw:1}),c=>A.human(c,A.LOOK.topcu,{hd:[-10,-22,17,-30,1.25]})]);
o.top=m([1,2,3].flatMap(l=>[-.75,-.5,-.25,-.125].flatMap(r=>[c=>A.TW.gun(c,l,{r,a:null}),...N(12,i=>c=>A.TW.gun(c,l,{r,a:(i+.4)/12}))])));
o.mehter=m([...N(12,i=>c=>A.human(c,A.LOOK.meh,{i:i/12})),...N(10,i=>c=>A.human(c,Object.assign({},A.LOOK.meh,{nt:1}),{a:Math.min(1,.36+i*.064)}))]);
o.ustaa=m(N(10,i=>c=>A.human(c,A.LOOK.usta,{a:(i+.5)/10})));return o}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':300,'height':150});cx.route('**/gc.zgo.at/**',lambda r:r.abort());pg=cx.new_page()
    pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.goto((D.parent/'janissary-defence/index.html').as_uri()+'?ql=0');pg.wait_for_timeout(300);r=pg.evaluate(JS);b.close()
(D/'js/2z_kutu.js').write_text('// olc.py üretir: [sol, üst, en, boy]\nconst BT='+re.sub(r'"(\w+)"',r'\1',json.dumps(r,separators=(',',':')))+';\n')
print(len(r),'kutu');print({k:r[k] for k in ['eskw','eska','agam','pehf','tepa','okcu','topcu','top','ustaa']})
