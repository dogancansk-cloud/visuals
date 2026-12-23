// node test/denge.js [oyun sayısı] → binlerce tam oyun, denge ve hata raporu
const fs=require('fs'),path=require('path');
const O=new Function(fs.readFileSync(path.join(__dirname,'../js/0-kurallar.js'),'utf8')+';return Oyun')();
const N=+process.argv[2]||500;const sur=[],kh={},kr={},kade={},bec={},say={n:0,savas:0,ber:0,log:0,logMax:0};let hata=0;const t0=Date.now();
for(let g=0;g<N;g++){const G=O.yeni(g*7919+13);O.basla(G,G.secenek[g%4],{hepsi:1,bec:.35+.65*(g%7)/6});
  try{while(!G.bitti&&G.tur<40){const x=O.turuBitir(G);if(x){say.savas++;if(x.kazanan<0)say.ber++;say.log+=x.log.length;say.logMax=Math.max(say.logMax,x.log.length)}
      for(const p of G.oy){if(p.masa.length>7||p.el.length>10||p.altin<0)throw Error('sınır '+p.masa.length+' '+p.el.length+' '+p.altin);for(const u of p.masa)if(!(u.a>=0&&u.c>0))throw Error('güç '+JSON.stringify(u))}
      // havuz korunumu
      if(G.tur%3===0){const t={};for(const p of G.oy){for(const u of[...p.dukkan,...p.el,...(p.sira&&p.oldu?p.masa:p.masa)])if(!O.K[u.k].cocuk)t[u.k]=(t[u.k]||0)+(u.al?3:1)+0;for(const u of p.masa)if(u.kt)t.serbetci=(t.serbetci||0)+u.kt}
        for(const k of O.LISTE)if(G.havuz[k.id]+(t[k.id]||0)>O.AYAR.havuz[k.k]||G.havuz[k.id]<0)throw Error('havuz '+k.id+' '+G.havuz[k.id]+' '+(t[k.id]||0))}
      if(!G.bitti)O.turBasla(G)}
    sur.push(G.tur);for(const p of G.oy){const h=kh[p.kh]=kh[p.kh]||[0,0,0];h[0]++;h[1]+=p.sira;h[2]+=p.sira===1;const b=p.bec.toFixed(2),q=bec[b]=bec[b]||[0,0];q[0]++;q[1]+=p.sira;
      for(const u of p.masa){const c=kr[u.k]=kr[u.k]||[0,0,0];c[0]++;c[1]+=p.sira;c[2]+=u.al}}
    const w=G.oy.find(p=>p.sira===1),t=w&&O.anaTur(w);if(t)kade[t.t+(t.n>=4?'':' (karma)')]=(kade[t.t+(t.n>=4?'':' (karma)')]||0)+1;
  }catch(e){hata++;if(hata<4)console.log('HATA oyun',g,'tur',G.tur,e.stack.split('\n').slice(0,4).join(' | '))}}
sur.sort((a,b)=>a-b);const q=x=>sur[Math.floor(sur.length*x)];
console.log(`${N} oyun, ${hata} hata, ${Date.now()-t0} ms. Tur: %10 ${q(.1)}, orta ${q(.5)}, %90 ${q(.9)}, en uzun ${sur[sur.length-1]}. Berabere %${(say.ber/say.savas*100).toFixed(1)}. Kayıt ort ${(say.log/say.savas).toFixed(0)}, en çok ${say.logMax}`);
console.log('Kahraman (ort. sıra, birincilik %):',Object.entries(kh).map(([k,v])=>`${k} ${(v[1]/v[0]).toFixed(2)} %${(v[2]/v[0]*100).toFixed(0)}`).join(', '));
console.log('Beceri:',Object.entries(bec).sort().map(([k,v])=>k+':'+(v[1]/v[0]).toFixed(2)).join(' '));
console.log('Kazanan masa:',Object.entries(kade).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} %${(v/N*100).toFixed(0)}`).join(', '));
const yok=O.LISTE.filter(k=>!kr[k.id]).map(k=>k.id);console.log('Son masada hiç görülmeyen:',yok.join(' ')||'yok');
console.log('Kart (son masadaki ort. sıra | sayı):',Object.entries(kr).filter(([k])=>!O.K[k].cocuk).sort((a,b)=>a[1][1]/a[1][0]-b[1][1]/b[1][0]).map(([k,v])=>`${k}${O.K[k].k} ${(v[1]/v[0]).toFixed(1)}|${(v[0]/N).toFixed(2)}`).join(', '));
