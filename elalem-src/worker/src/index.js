// Elâlem Ne Der: Worker + D1 + Workers AI + statik dosyalar (dogancansk.com/elalem)
import DAVALAR from '../../web/src/davalar.json';
import {KATS} from '../../web/src/kat.js';
import {kotu,linkVar} from '../../web/src/suz.js';
import {suzgec,zeka} from './denetim.js';
import NESNE from './nesneler.json';import YUZ from './yuzler.json';
const KOK='/elalem',BIZIM=new Map(DAVALAR.map(d=>[d.i,d])),GUNLUK=3,GIZLE=3,AGOY=10,SIK=['kisisel','kufur','siddet','reklam'];
for(let i=0;i<24;i++){kotu('Deneme s1k*k a.b.c komşu '+i+' matkap ne? Beşiktaş @li '+String.fromCharCode(97+i)+'mk');linkVar('www.a'+i);}
const J=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...h}});
const H=(s,neden)=>J({neden},s);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const ozet=async m=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m)));
const rast=n=>{const A='abcdefghjkmnpqrstuvwxyz23456789',b=crypto.getRandomValues(new Uint8Array(n));let s='';for(const x of b)s+=A[x%A.length];return s;};
const esit=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let f=0;for(let i=0;i<a.length;i++)f|=a.charCodeAt(i)^b.charCodeAt(i);return f===0;};
const temiz=(s,n)=>typeof s!=='string'?'':[...s.normalize('NFC').replace(/[\p{Cf}\p{Co}\p{Cs}]/gu,c=>c==='\u200d'?c:'').replace(/\p{Cc}/gu,' ').replace(/\p{M}{3,}/gu,'').replace(/\s+/g,' ').trim()].slice(0,n).join('').trim();
const govde=async r=>{if(+(r.headers.get('content-length')||0)>8192)return null;try{const t=await r.text();if(t.length>8192)return null;const o=JSON.parse(t);return o&&typeof o==='object'&&!Array.isArray(o)?o:null;}catch(_){return null;}};
// ayni evden gelen IPv6 adresleri tek ag sayilir (ilk dort bolum)
const ip=r=>{const a=r.headers.get('cf-connecting-ip')||'yok';if(!a.includes(':'))return a;const [s,e]=a.toLowerCase().split('::'),b=x=>(x||'').split(':').filter(Boolean),k=b(s),t=b(e);return [...k,...(e===undefined?[]:Array(Math.max(0,8-k.length-t.length)).fill('0')),...t].slice(0,4).map(x=>x.replace(/^0+(?=.)/,'')).join(':');};
// agin geri cevrilemeyen ozeti: cerezi silip yeniden gelen ayni kisi sayilmasin diye; yalniz o dava icin gecerli
const agoz=async(env,r,ne)=>(await ozet((env.TUZ||'')+ne+'|'+ip(r))).slice(0,20);
const sinir=async(l,k)=>{if(!l)return true;try{return (await l.limit({key:k})).success;}catch(_){return true;}};
const gun=()=>new Date(Date.now()+108e5).toISOString().slice(0,10); // Türkiye günü
const say1=(env,ne)=>env.DB.prepare('INSERT INTO gun (g,ne,n) VALUES (?,?,1) ON CONFLICT(g,ne) DO UPDATE SET n=n+1').bind(gun(),ne);
// oy verenin numarası: rastgele çerez, sunucuda yalnız özeti
async function kimlik(r){
  const m=/(?:^|;\s*)enk=([a-z0-9]{24})(?:;|$)/.exec(r.headers.get('cookie')||'');const k=m?m[1]:rast(24);
  return {kim:(await ozet('enk:'+k)).slice(0,24),bas:m?{}:{'set-cookie':`enk=${k}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax`}};
}
const disari=(s,ek={})=>({i:s.id,k:s.k,...JSON.parse(s.veri),...ek});
async function bul(env,id){if(BIZIM.has(id))return {bizim:1};if(!/^z[a-z0-9]{7}$/.test(id))return null;const s=await env.DB.prepare('SELECT id,k,veri,durum FROM dava WHERE id=?').bind(id).first();return s&&s.durum==='yayin'?s:null;}
const sayi=async(env,id)=>{const s=await env.DB.prepare('SELECT a,b FROM say WHERE id=?').bind(id).first();return s?[s.a,s.b]:[0,0];};
async function tepkiler(env,id,kim){const {results}=await env.DB.prepare('SELECT e,COUNT(*) n,MAX(kim=?2) ben FROM tepki WHERE id=?1 GROUP BY e').bind(id,kim).all(),tp=[0,0,0,0],bt=[];for(const x of results){tp[x.e]=x.n;if(x.ben)bt.push(x.e);}return {tp,bt};}

async function api(r,env,ctx,yol){
  const m=r.method,[p,a]=yol.split('/').filter(Boolean),u=new URL(r.url);
  if(m==='POST'){const o=r.headers.get('origin');if(!o||new URL(o).host!==u.host)return H(403,'kaynak');}else if(m!=='GET')return H(405,'yontem');
  if(p==='ozet'&&m==='GET'){
    const c=caches.default,k=new Request(u.origin+KOK+'/api/ozet');let y=await c.match(k);if(y){const h=new Headers(y.headers);h.set('cache-control','no-store');return new Response(y.body,{headers:h});}
    const [s,d]=await env.DB.batch([env.DB.prepare("SELECT s.id,s.a,s.b FROM say s LEFT JOIN dava d ON d.id=s.id WHERE d.id IS NULL OR d.durum='yayin'"),env.DB.prepare("SELECT id,k,veri FROM dava WHERE durum='yayin' ORDER BY olustu DESC LIMIT 80")]);
    const v={s:s.results.map(x=>[x.id,x.a,x.b]),y:d.results.map(x=>disari(x))};y=J(v,200,{'cache-control':'public, max-age=20'});ctx.waitUntil(c.put(k,y.clone()));const h=new Headers(y.headers);h.set('cache-control','no-store');return new Response(y.body,{headers:h});
  }
  if(p==='dava'&&m==='GET'){const s=await bul(env,a||'');if(!s||s.bizim)return H(404,'yok');return J(disari(s,{say:await sayi(env,a)}));}
  if(p==='say'&&m==='GET'){if(!await bul(env,a||''))return H(404,'yok');const {kim}=await kimlik(r);const [s,t]=await Promise.all([sayi(env,a),tepkiler(env,a,kim)]);return J({say:s,...t});}
  if(p==='yonet'){
    if(!env.YONET||!esit(await ozet(r.headers.get('x-yonet')||''),env.YONET)){await sinir(env.AZ,'y'+ip(r));return H(403,'yetki');}
    if(m==='GET'){const [d,t,k,g,q]=await env.DB.batch([env.DB.prepare('SELECT d.id,d.k,d.veri,d.durum,d.neden,d.olustu,COALESCE(s.a,0) a,COALESCE(s.b,0) b,(SELECT COUNT(*) FROM sikayet x WHERE x.id=d.id) sik,(SELECT GROUP_CONCAT(DISTINCT neden) FROM sikayet x WHERE x.id=d.id) sn FROM dava d LEFT JOIN say s ON s.id=d.id ORDER BY d.olustu DESC LIMIT 200'),env.DB.prepare('SELECT COALESCE(SUM(a+b),0) n FROM say'),env.DB.prepare('SELECT COUNT(DISTINCT kim) n FROM oy'),env.DB.prepare("SELECT COALESCE(SUM(n),0) n FROM gun WHERE g=? AND ne='oy'").bind(gun()),env.DB.prepare("SELECT ne,SUM(n) n FROM gun WHERE ne LIKE 'ret-%' GROUP BY ne")]);
      return J({d:d.results.map(x=>disari(x,{durum:x.durum,neden:x.neden,z:x.olustu,say:[x.a,x.b],sik:x.sik,sn:x.sn||''})),oy:t.results[0].n,kisi:k.results[0].n,bugun:g.results[0].n,ret:q.results.map(x=>x.ne.slice(4)+' '+x.n).join(', ')||'0'});}
    const b=await govde(r);if(!b||!/^z[a-z0-9]{7}$/.test(b.i||''))return H(400,'veri');
    if(b.y==='yayin')await env.DB.batch([env.DB.prepare("UPDATE dava SET durum='yayin' WHERE id=?").bind(b.i),env.DB.prepare('DELETE FROM sikayet WHERE id=?').bind(b.i)]);
    else if(b.y==='ret')await env.DB.prepare("UPDATE dava SET durum='ret' WHERE id=?").bind(b.i).run();
    else if(b.y==='sil')await env.DB.batch(['dava','say','oy','tepki','sikayet'].map(t=>env.DB.prepare(`DELETE FROM ${t} WHERE id=?`).bind(b.i)));else return H(400,'veri');
    ctx.waitUntil(caches.default.delete(new Request(u.origin+KOK+'/api/ozet')));return J({});
  }
  if(m!=='POST')return H(404,'yok');
  const b=await govde(r);if(!b)return H(400,'veri');const {kim,bas}=await kimlik(r);
  if(p==='oy'){
    if((b.t!==0&&b.t!==1)||typeof b.d!=='string')return H(400,'veri');if(!await sinir(env.OY,ip(r))||!await sinir(env.AZ,ip(r)+b.d))return H(429,'hizli');
    if(!await bul(env,b.d))return H(404,'yok');let s=200,t=b.t;
    const e=await env.DB.prepare(`INSERT INTO oy (id,kim,t,olustu,ipoz) SELECT ?1,?2,?3,?4,?5 WHERE (SELECT COUNT(*) FROM oy WHERE id=?1 AND ipoz=?5)<${AGOY} ON CONFLICT DO NOTHING`).bind(b.d,kim,b.t,Date.now(),await agoz(env,r,'oy'+gun()+b.d)).run();
    if(e.meta.changes)await env.DB.batch([env.DB.prepare(`INSERT INTO say (id,a,b) VALUES (?1,?2,?3) ON CONFLICT(id) DO UPDATE SET a=a+?2,b=b+?3`).bind(b.d,b.t?0:1,b.t),say1(env,'oy')]);
    else{const o=await env.DB.prepare('SELECT t FROM oy WHERE id=? AND kim=?').bind(b.d,kim).first();if(!o)return H(429,'ag');s=409;t=o.t;}
    const [n,q]=await Promise.all([sayi(env,b.d),tepkiler(env,b.d,kim)]);return J({say:n,t,...q},s,bas);
  }
  if(p==='tepki'){
    if(![0,1,2,3].includes(b.e)||typeof b.d!=='string')return H(400,'veri');if(!await sinir(env.OY,ip(r)))return H(429,'hizli');if(!await bul(env,b.d))return H(404,'yok');
    const e=await env.DB.prepare('INSERT INTO tepki (id,e,kim) VALUES (?,?,?) ON CONFLICT DO NOTHING').bind(b.d,b.e,kim).run();if(!e.meta.changes)await env.DB.prepare('DELETE FROM tepki WHERE id=? AND e=? AND kim=?').bind(b.d,b.e,kim).run();
    return J(await tepkiler(env,b.d,kim),200,bas);
  }
  if(p==='sikayet'){
    if(!SIK.includes(b.n)||!/^z[a-z0-9]{7}$/.test(b.d||''))return H(400,'veri');if(!await sinir(env.AZ,'s'+ip(r)))return H(429,'hizli');
    if(!await bul(env,b.d))return J({},200,bas);
    await env.DB.prepare('INSERT INTO sikayet (id,kim,neden,olustu,ipoz) SELECT ?1,?2,?3,?4,?5 WHERE NOT EXISTS (SELECT 1 FROM sikayet WHERE id=?1 AND ipoz=?5) ON CONFLICT DO NOTHING').bind(b.d,kim,b.n,Date.now(),await agoz(env,r,'sikayet'+b.d)).run();
    await env.DB.prepare(`UPDATE dava SET durum='gizli' WHERE id=?1 AND durum='yayin' AND (SELECT COUNT(*) FROM sikayet WHERE id=?1)>=${GIZLE}`).bind(b.d).run();return J({},200,bas);
  }
  if(p==='dava'){
    if(!await sinir(env.AZ,'d'+ip(r)))return H(429,'hizli');if(b.w)return H(422,'anlamsiz');
    const taraf=t=>Array.isArray(t)?[YUZ.includes(t[0])?t[0]:'kiz',temiz(t[1],22),temiz(t[2],320)]:null,d={t:temiz(b.t,60),n:NESNE.includes(b.n)?b.n:'cay',...(/^t\d{1,6}$/.test(b.g||'')?{g:b.g}:{}),A:taraf(b.A),...(b.B?{B:taraf(b.B)}:{})};
    if(!KATS[b.k]||[...d.t].length<6||!d.A||[...d.A[2]].length<40||('B' in d&&(!d.B||d.A[1].length<2||d.B[1].length<2||[...d.B[2]].length<40)))return H(422,'veri');
    const g=gun(),ipoz=(await ozet((env.TUZ||'')+g+ip(r))).slice(0,20),c=await env.DB.prepare('SELECT (SELECT COUNT(*) FROM dava WHERE kim=?1 AND olustu>?2) n,(SELECT COUNT(*) FROM dava WHERE ipoz=?3) m').bind(kim,Date.now()-864e5,ipoz).first();if(c.n>=GUNLUK||c.m>=GUNLUK*4)return H(422,'cok');
    const geri=async n=>{await say1(env,'ret-'+n).run();return J({neden:n==='suc'?'anlamsiz':n},422,bas);};
    const s=suzgec([d.t,d.A[1],d.A[2],...(d.B?[d.B[1],d.B[2]]:[])]);if(s)return geri(s);
    const z=await zeka(env,d);if(z.karar==='ret')return geri(['siddet','cinsel','kisisel','suclama','nefret','siyaset','kufur','suc','anlamsiz'].includes(z.neden)?z.neden:'anlamsiz');
    const id='z'+rast(7),du=z.karar==='yayin'?'yayin':'bekle';
    await env.DB.prepare('INSERT INTO dava (id,k,veri,durum,neden,kim,ipoz,olustu) VALUES (?,?,?,?,?,?,?,?)').bind(id,b.k,JSON.stringify(d),du,z.neden||'',kim,ipoz,Date.now()).run();
    if(du==='yayin')ctx.waitUntil(caches.default.delete(new Request(u.origin+KOK+'/api/ozet')));return J({i:id,k:b.k,...d,durum:du},201,bas);
  }
  return H(404,'yok');
}
const GUV={'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','x-frame-options':'SAMEORIGIN','content-security-policy':"default-src 'self'; script-src 'self' https://gc.zgo.at https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://dogancansk.goatcounter.com; connect-src 'self' https://dogancansk.goatcounter.com https://cloudflareinsights.com; font-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'"};
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SAYFA=/^(?:|d\/[a-z0-9-]{3,40}|mahalle(?:\/[a-z]{2,10})?|defter|ac|kurallar|yonet)$/;
export default {
  async fetch(r,env,ctx){
    const u=new URL(r.url),yol=u.pathname;
    if((r.headers.get('cf-visitor')||'').includes('"http"')&&(r.method==='GET'||r.method==='HEAD')){u.protocol='https:';return Response.redirect(u.href,301);}
    if(yol===KOK)return Response.redirect(u.origin+KOK+'/'+u.search,301);
    if(!yol.startsWith(KOK+'/'))return new Response('Bulunamadi',{status:404});
    const s=yol.slice(KOK.length+1);
    if(s.startsWith('api/')){try{return await api(r,env,ctx,s.slice(4));}catch(e){console.error(e&&e.stack||e);return H(500,'sunucu');}}
    if(r.method!=='GET'&&r.method!=='HEAD')return new Response(null,{status:405});
    if(s==='sitemap.xml')return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['','mahalle','ac','kurallar',...Object.keys(KATS).map(k=>'mahalle/'+k),...BIZIM.keys()].map((x,i)=>`<url><loc>${u.origin}${KOK}/${i>=4+Object.keys(KATS).length?'d/':''}${x}</loc></url>`).join('')}</urlset>`,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600'}});
    if(s.length>1&&s.endsWith('/'))return Response.redirect(u.origin+KOK+'/'+s.replace(/\/+$/,'')+u.search,301);
    // yayin yayilirken baska surumun dosyasi istenirse elimizdekini ver, saklatma
    const m=/^(app|stil)\.[0-9a-f]{8}\.(js|css)$/.exec(s);if(m){const y=await env.ASSETS.fetch(new Request(`${u.origin}${KOK}/${m[1]}.${m[2]}`)),h=new Headers(y.headers);h.set('cache-control','no-store');return new Response(y.body,{status:y.status,headers:h});}
    if(!SAYFA.test(s))return new Response('Bulunamadi',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
    const y=await env.ASSETS.fetch(new Request(u.origin+KOK+'/index.html')),h=new Headers(y.headers);h.set('content-type','text/html; charset=utf-8');h.set('cache-control','public, max-age=0, must-revalidate');h.delete('etag');for(const k in GUV)h.set(k,GUV[k]);
    if(!s)return new Response(y.body,{status:200,headers:h});
    if(s==='defter'||s==='yonet')h.set('x-robots-tag','noindex');
    let b,d,g='ana',kod=200,ic='';
    if(s.startsWith('d/')){const id=s.slice(2);let v=BIZIM.get(id);if(v)g=id;else{const q=await bul(env,id).catch(()=>null);if(q){v=disari(q);g='_'+q.k;h.set('x-robots-tag','noindex');}}
      if(!v){kod=404;b='Bu dava kaldırılmış';d='';h.set('x-robots-tag','noindex');}else{b=v.t;d=(v.A[1]?v.A[1]+': ':'')+v.A[2];if(d.length>190)d=d.slice(0,187)+'…';ic=`<article class="on"><h1>${kac(v.t)}</h1>${[v.A,v.B].filter(Boolean).map(t=>`<h2>${kac(t[1]||'Anlatan')}</h2><p>${kac(t[2])}</p>`).join('')}<p>Sence kim haklı?</p></article>`;}}
    else{const k=s.startsWith('mahalle/')&&KATS[s.slice(8)];[b,d]=k?[k.ad+' davaları',k.a+' Oku, haklıya mührü bas, elâlem ne demiş gör.']:{mahalle:['Mahalle','Düğün salonundan plazaya on dört yer, yüzlerce dava.'],defter:['Defterim','Mührü bastığın davaların pulları.'],ac:['Davanı aç','Olayı anlat, elâlem kimin haklı olduğuna karar versin.'],kurallar:['Kurallar ve gizlilik','Elâlem Ne Der kuralları ve gizlilik.'],yonet:['Yönetim','']}[s]||['Elâlem Ne Der',''];}
    const icr=v=>({element(e){e.setAttribute('content',v);}}),url=u.origin+KOK+'/'+s;
    return new HTMLRewriter().on('title',{element(e){e.setInnerContent(b+' | Elâlem Ne Der');}}).on('meta[name=description]',icr(d)).on('meta[property="og:title"]',icr(s.startsWith('d/')&&kod===200?`“${b}” Sence kim haklı?`:b)).on('meta[property="og:description"]',icr(d)).on('meta[property="og:url"]',icr(url)).on('meta[property="og:image"]',icr(`${u.origin}${KOK}/o/${g}.jpg`)).on('link[rel=canonical]',{element(e){e.setAttribute('href',url);}}).on('main',{element(e){if(ic)e.append(ic,{html:true});}}).transform(new Response(y.body,{status:kod,headers:h}));
  }
};
