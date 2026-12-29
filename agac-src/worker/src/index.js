// Yilbasi agacim: dogancansk.com/agac  (Worker + D1 + statik dosyalar)
import {SORU,koy} from '../../web/src/metin.js';
import {kotu,linkVar} from '../../web/src/suz.js';
import SUSLER from './susler.json';
const HEDEF=5,EN_COK=500,ISIK=['renkli','sicak','buz','seker'];
const KOK='/agac';
// suzgecin duzenli ifadeleri istek sirasinda degil, Worker acilirken derlensin (ucretsiz planda istek basina 10 ms islemci suresi var)
for(let i=0;i<24;i++){kotu('Deneme s1k*k a.b.c En sevdiğim '+i+' yemek ne? it’s Beşiktaş @li '+String.fromCharCode(97+i)+'mk');linkVar('www.a'+i);}
const J=(o,s=200)=>new Response(s===204?null:JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const H=(s,m,ek)=>J({hata:m,...ek},s);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const ozet=async m=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m)));
const rast=n=>{const A='abcdefghjkmnpqrstuvwxyz23456789',b=crypto.getRandomValues(new Uint8Array(n));let s='';for(const x of b)s+=A[x%A.length];return s;};
const imza=async(gizli,m)=>{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(gizli),{name:'HMAC',hash:'SHA-256'},false,['sign']);return hex(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(m))).slice(0,32);};
const esit=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let f=0;for(let i=0;i<a.length;i++)f|=a.charCodeAt(i)^b.charCodeAt(i);return f===0;};
// gorunmez / yon degistiren karakterleri at, bosluklari topla, uzunlugu sinirla
const temiz=(s,n)=>typeof s!=='string'?'':[...s.normalize('NFC').replace(/[\p{Cf}\p{Co}\p{Cs}]/gu,c=>c==='\u200d'?c:'').replace(/\p{Cc}/gu,' ').replace(/\p{M}{3,}/gu,'').replace(/\s+/g,' ').trim()].slice(0,n).join('').trim();
const say=(v,a,b)=>typeof v==='number'&&Number.isFinite(v)&&v>=a&&v<=b;
const govde=async (r,enc=4096)=>{if(+(r.headers.get('content-length')||0)>enc)return null;try{const t=await r.text();if(t.length>enc)return null;const o=JSON.parse(t);return o&&typeof o==='object'&&!Array.isArray(o)?o:null;}catch(_){return null;}};
async function sinir(env,r,ad){const l=env[ad];if(!l)return true;const ip=r.headers.get('cf-connecting-ip')||'yok';try{return (await l.limit({key:ip})).success;}catch(_){return true;}}
const bul=(env,id)=>env.DB.prepare('SELECT * FROM agac WHERE id=?').bind(id).first();
const sahipMi=async(a,r)=>{const k=r.headers.get('x-anahtar');return !!k&&k.length<80&&esit(await ozet(k),a.anahtar);};

// soru: "gece" (eski, 4 secenek), "gece:6" ya da kendi yazilan {m,o}. Donen: saklanacak bicim, gecersizse null
const secN=q=>typeof q==='string'?+q.split(':')[1]||4:q.o.length;
function soruAl(q){
  if(typeof q==='string'){const m=/^([a-z]{2,12})(:6)?$/.exec(q);return m&&Object.hasOwn(SORU,m[1])?q:null;}
  if(!q||typeof q!=='object'||!Array.isArray(q.o)||q.o.length<2||q.o.length>6)return null;
  const m=temiz(q.m,90),o=q.o.map(x=>temiz(x,40));return [...m].length>2&&o.every(Boolean)&&new Set(o.map(x=>x.toLocaleLowerCase('tr'))).size===o.length?{m,o}:null;
}

async function api(r,env,yol){
  const m=r.method,p=yol.split('/').filter(Boolean); // agac / id / coz|sus / i
  if(p[0]!=='agac')return H(404,'yok');
  const kaynak=r.headers.get('origin');if(m!=='GET'&&kaynak&&new URL(kaynak).host!==new URL(r.url).host)return H(403,'kaynak');
  if(p.length===1){
    if(m!=='POST')return H(405,'yontem');if(!await sinir(env,r,'KUR'))return H(429,'cok');
    const b=await govde(r,16384);if(!b)return H(400,'veri');const ad=temiz(b.ad,20);if(!ad||!Array.isArray(b.s)||b.s.length!==10)return H(400,'veri');
    const s=b.s.map(q=>Array.isArray(q)?[soruAl(q[0]),q[1]]:[null]);if(!s.every(([q,c])=>q&&Number.isInteger(c)&&c>=0&&c<secN(q)))return H(400,'veri');
    const hz=s.filter(([q])=>typeof q==='string').map(([q])=>q.split(':')[0]);if(new Set(hz).size!==hz.length)return H(400,'veri');
    if(kotu(ad))return H(422,'kufur',{yer:'ad'});const kt=s.findIndex(([q])=>q.m&&[q.m,...q.o].some(x=>kotu(x)||linkVar(x)));if(kt>=0)return H(422,'kufur',{yer:'soru',i:kt});
    const id=rast(7),k=rast(28);await env.DB.prepare('INSERT INTO agac (id,ad,dil,sorular,anahtar,gizli,olustu) VALUES (?,?,?,?,?,?,?)').bind(id,ad,b.dil==='en'?'en':'tr',JSON.stringify(s),await ozet(k),rast(32),Date.now()).run();
    return J({id,k},201);
  }
  const id=p[1];if(!/^[a-z0-9]{5,12}$/.test(id))return H(404,'yok');if(m==='POST'&&!await sinir(env,r,p[2]==='coz'?'COZ':'AS'))return H(429,'cok');const a=await bul(env,id);if(!a)return H(404,'yok');const S=JSON.parse(a.sorular);
  if(p.length===2){
    if(m==='GET'){const n=new URL(r.url).searchParams.get('n');if(n!==null&&+n===a.n)return J(null,204);const sahip=await sahipMi(a,r);const {results}=await env.DB.prepare('SELECT i,ad,sus,x,y,puan,mesaj,cevap FROM sus WHERE agac=? ORDER BY i DESC LIMIT ?').bind(id,EN_COK).all();
      return J({ad:a.ad,isik:a.isik,yandi:!!a.yandi,q:S.map(q=>q[0]),n:a.n,sahip,s:results.reverse().map(s=>({i:s.i,ad:s.ad,sus:s.sus,x:s.x,y:s.y,puan:s.puan,...(sahip&&s.mesaj?{not:s.mesaj}:{}),...(sahip&&s.cevap?{c:[...s.cevap].map(Number)}:{})})),...(sahip?{cv:S.map(q=>q[1])}:{})});}
    if(m!=='PATCH'&&m!=='DELETE')return H(405,'yontem');if(!await sahipMi(a,r))return H(403,'yetki');
    if(m==='DELETE'){await env.DB.batch([env.DB.prepare('DELETE FROM sus WHERE agac=?').bind(id),env.DB.prepare('DELETE FROM agac WHERE id=?').bind(id)]);return J({});}
    const b=await govde(r);if(!b||!ISIK.includes(b.isik))return H(400,'veri');if(!a.yandi)return H(403,'kilit');const u=await env.DB.prepare('UPDATE agac SET isik=?,n=n+1 WHERE id=? RETURNING n').bind(b.isik,id).first();return J({n:u.n});
  }
  if(p[2]==='coz'&&p.length===3){
    if(m!=='POST')return H(405,'yontem');
    const b=await govde(r),c=b&&b.c;if(!Array.isArray(c)||c.length!==10||!c.every((v,i)=>Number.isInteger(v)&&v>=0&&v<secN(S[i][0])))return H(400,'veri');
    const d=S.map((q,i)=>q[1]===c[i]?1:0),pu=d.reduce((x,y)=>x+y,0),g=pu+'.'+Date.now().toString(36)+'.'+rast(12)+'.'+c.join('');return J({p:pu,d,c:S.map(q=>q[1]),j:g+'.'+await imza(a.gizli,g)});
  }
  if(p[2]==='sus'){
    if(p.length===3){
      if(m!=='POST')return H(405,'yontem');
      const b=await govde(r);if(!b||typeof b.j!=='string'||b.j.length>90)return H(400,'veri');const P=b.j.split('.'),im=P.pop(),[pu,za,ra,cv='']=P;if(P.length<3||P.length>4||!esit(await imza(a.gizli,P.join('.')),im))return H(403,'jeton'); // 3 parcali: 29 Aralik 22:30 oncesi jetonlarif(Date.now()-parseInt(za,36)>864e5)return H(403,'eski');
      const ad=temiz(b.ad,20);if(!ad||!SUSLER.includes(b.sus)||!say(b.x,-3.6,3.6)||!say(b.y,0,7))return H(400,'veri');const nt=temiz(b.not,140);if(kotu(ad))return H(422,'kufur',{yer:'ad'});if(nt&&kotu(nt))return H(422,'kufur',{yer:'not'});
      const say_=await env.DB.prepare('SELECT COUNT(*) c FROM sus WHERE agac=?').bind(id).first();if(say_.c>=EN_COK)return H(409,'dolu');
      try{const [,u]=await env.DB.batch([
        env.DB.prepare('INSERT INTO sus (agac,i,ad,sus,x,y,puan,mesaj,jeton,olustu,cevap) SELECT ?,COALESCE(MAX(i),0)+1,?,?,?,?,?,?,?,?,? FROM sus WHERE agac=?').bind(id,ad,b.sus,Math.round(b.x*1000)/1000,Math.round(b.y*1000)/1000,+pu,nt,ra,Date.now(),/^[0-5]{10}$/.test(cv)?cv:'',id),
        env.DB.prepare(`UPDATE agac SET n=n+1,yandi=CASE WHEN yandi=1 OR (SELECT COUNT(*) FROM sus WHERE agac=?1)>=${HEDEF} THEN 1 ELSE 0 END WHERE id=?1 RETURNING n,yandi`).bind(id)]);
        const s=await env.DB.prepare('SELECT i FROM sus WHERE jeton=?').bind(ra).first();return J({i:s.i,n:u.results[0].n,yandi:!!u.results[0].yandi},201);}
      catch(e){if(/UNIQUE/i.test(String(e&&e.message)))return H(409,'jeton');throw e;}
    }
    if(p.length===4&&m==='DELETE'&&/^\d{1,6}$/.test(p[3])){if(!await sahipMi(a,r))return H(403,'yetki');const [,u]=await env.DB.batch([env.DB.prepare('DELETE FROM sus WHERE agac=? AND i=?').bind(id,+p[3]),env.DB.prepare('UPDATE agac SET n=n+1 WHERE id=? RETURNING n').bind(id)]);return J({n:u.results[0].n});}
  }
  return H(404,'yok');
}
const GUV={'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','x-frame-options':'SAMEORIGIN','content-security-policy':"default-src 'self'; script-src 'self' https://gc.zgo.at https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://dogancansk.goatcounter.com; connect-src 'self' https://dogancansk.goatcounter.com https://cloudflareinsights.com; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'"};
export default {
  async fetch(r,env){
    const u=new URL(r.url),yol=u.pathname;
    if((r.headers.get('cf-visitor')||'').includes('"http"')&&(r.method==='GET'||r.method==='HEAD')){u.protocol='https:';return Response.redirect(u.href,301);}
    if(yol===KOK)return Response.redirect(u.origin+KOK+'/'+u.search,301);
    if(!yol.startsWith(KOK+'/'))return new Response('Bulunamadi',{status:404});
    if(yol.startsWith(KOK+'/api/')){try{return await api(r,env,yol.slice((KOK+'/api').length));}catch(e){console.error(e&&e.stack||e);return H(500,'sunucu');}}
    if(r.method!=='GET'&&r.method!=='HEAD')return new Response(null,{status:405});
    // sayfa: kok ya da agac kimligi (dosyalar Worker'a gelmeden sunulur)
    let id=yol.slice(KOK.length+1);if(/^[A-Za-z0-9]{5,12}\/+$/.test(id)||/[A-Z]/.test(id)&&/^[A-Za-z0-9]{5,12}$/.test(id))return Response.redirect(u.origin+KOK+'/'+id.replace(/\/+$/,'').toLowerCase()+u.search,301);
    const sayfa=id===''||id==='index.html';if(!sayfa&&!/^[a-z0-9]{5,12}$/.test(id))return new Response('Bulunamadi',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
    const y=await env.ASSETS.fetch(new Request(u.origin+KOK+'/index.html',{method:'GET'}));const h=new Headers(y.headers);h.set('content-type','text/html; charset=utf-8');h.set('cache-control','public, max-age=0, must-revalidate');h.delete('etag');for(const k in GUV)h.set(k,GUV[k]);
    if(sayfa)return new Response(y.body,{status:200,headers:h});
    let a=null;try{a=await env.DB.prepare('SELECT ad,dil FROM agac WHERE id=?').bind(id).first();}catch(e){console.error(e);}
    h.set('x-robots-tag','noindex, nofollow');if(!a)return new Response(y.body,{status:404,headers:h});
    const en=a.dil==='en',b=en?koy('{s} New Year tree',a.ad):koy('{in} yılbaşı ağacı',a.ad),d=en?koy('How well do you know {ad}? Guess 10 answers and hang an ornament on the tree.',a.ad):koy('{i} ne kadar tanıyorsun? 10 soruyu tahmin et, ağacına bir süs as.',a.ad);
    const ic=v=>({element(e){e.setAttribute('content',v);}});
    return new HTMLRewriter().on('title',{element(e){e.setInnerContent(b);}}).on('meta[name=description]',ic(d)).on('meta[property="og:title"]',ic(b)).on('meta[property="og:description"]',ic(d)).on('meta[property="og:url"]',ic(u.origin+KOK+'/'+id)).on('meta[property="og:image"]',ic(u.origin+KOK+'/g/'+(en?'paylas-en.jpg':'paylas.jpg'))).on('link[rel=canonical]',{element(e){e.remove();}}).transform(new Response(y.body,{status:200,headers:h}));
  }
};
