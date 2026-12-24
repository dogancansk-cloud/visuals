import json,base64,re,sys,numpy as np
D='/tmp/claude-0/s/612300309271/scratchpad/'; p='/root/visuals/kariye_3d_serbest.html'
import subprocess
s=subprocess.run(['git','-C','/root/visuals','show','HEAD:kariye_3d_serbest.html'],capture_output=True).stdout.decode('utf-8')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
V=sys.argv[1] if len(sys.argv)>1 else '1'
import os
G='/root/visuals/kariye-ic/'; sz={k:os.path.getsize(G+f) if os.path.exists(G+f) else 0 for k,f in (('full','kariye_masaustu.glb'),('lite','kariye_telefon.glb'))}; mb=lambda k:('%.1f'%(sz[k]/1e6))
# 1) model yukleyici
i=s.index("function wantFull(){"); j=s.index("function fade(on){"); 
s=s[:i]+"""function wantFull(){if(Q.get('scan')==='full')return true; if(Q.get('scan')==='lite')return false;
  const max=renderer.capabilities.maxTextureSize; return !PHONE() && max>=8192;}
/* İç mekân modeli: tarama + fotoğraflarla keskinleştirilmiş doku + tamamlanmış duvar, zemin, sütun ve kubbeler (kariye-ic/) */
const KMODEL={full:{url:'kariye-ic/kariye_masaustu.glb?v=%s',n:%d,res:'2 × 8192x4096'},lite:{url:'kariye-ic/kariye_telefon.glb?v=%s',n:%d,res:'4096x4096 + 4096x2048'}};
async function getModel(m,onP){
  const r=await fetch(m.url); if(!r.ok)throw new Error('HTTP '+r.status);
  if(!r.body||!r.body.getReader)return r.arrayBuffer();
  const rd=r.body.getReader(),ch=[]; let n=0;
  for(;;){const {done,value}=await rd.read(); if(done)break; ch.push(value); n+=value.length; onP(Math.min(99,Math.round(100*n/m.n)));}
  const u=new Uint8Array(n); let o=0; for(const c of ch){u.set(c,o);o+=c.length;} return u.buffer;}
function loadScan(cb){
  if(SCAN){cb();return;} if(scanLoading)return; scanLoading=true;
  const full=wantFull(), M=KMODEL[full?'full':'lite'];
  const line=()=>T(full?UI.loadingFull:UI.loadingLite);
  $('ldT').textContent=T(UI.loading); $('ldS').textContent=line(); $('loader').classList.add('on');
  const fail=e=>{console.warn('model',e); $('ldT').textContent=T(UI.loadFail); $('ldS').textContent=T(UI.loadFail2); scanLoading=false; setTimeout(()=>$('loader').classList.remove('on'),6000);};
  getModel(M,pc=>{$('ldS').textContent=line()+' · %%'+pc;}).then(buf=>{
    new THREE.GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(buf,'',g=>{
      SCAN=g.scene; const an=Math.min(renderer.capabilities.getMaxAnisotropy(),full?16:8);
      SCAN.traverse(o=>{if(!o.isMesh)return; o.frustumCulled=false; const map=o.material.map;
        if(map){map.encoding=THREE.sRGBEncoding; map.anisotropy=an; map.minFilter=THREE.LinearMipmapLinearFilter; map.magFilter=THREE.LinearFilter; map.generateMipmaps=true; map.needsUpdate=true;
          o.material=new THREE.MeshBasicMaterial({map,side:THREE.DoubleSide,toneMapped:false}); try{renderer.initTexture(map);}catch(err){}}
        else{ // arka yüzey: önce çizilir, sonra derinlik silinir; yalnız ince yarıklardan görünür, hiçbir yüzeyin önüne geçmez
          o.material=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false}); o.renderOrder=-10; o.onAfterRender=r=>r.clearDepth();}});
      SCAN.visible=false; scene.add(SCAN);
      window.__scanRes=M.res;
      $('loader').classList.remove('on'); scanLoading=false; cb();
    },fail);
  }).catch(fail);
}
"""%(V,sz['full'],V,sz['lite'])+s[j:]
# 2) meshopt cozucu (MIT), GLTFLoader'dan hemen sonra
dec=open(D+'npm/node_modules/meshoptimizer/meshopt_decoder.js').read(); k=s.index('/* ---------- renderer / scene ---------- */'); k=s.rindex('<script>',0,k); assert '</script' not in dec; s=s[:k]+'<script>'+dec+'</script>\n'+s[k:]
# 3) kabuk: yalniz naos; yeni yuruyus izgarasi
a=s.index('window.__KSHELL='); b=s.index('</script>',a); body=s[a+len('window.__KSHELL='):b].strip().rstrip(';'); K=json.loads(body); d64=lambda x:base64.b64decode(x); e64=lambda x:base64.b64encode(x.tobytes()).decode(); pos=np.frombuffer(d64(K['pos']),np.int16).reshape(-1,3); col=np.frombuffer(d64(K['col']),np.uint8).reshape(-1,3); idx=np.frombuffer(d64(K['idx']),np.uint32 if K['i32'] else np.uint16).reshape(-1,3); c=(pos[idx]/100.).mean(1); n=(c[:,2]<4.0)&((c[:,0]>-4.6)|((c[:,0]>-5.0)&(c[:,2]>-3.1)&(c[:,2]<-1.1)))
f=D+'naos_at.npy'
if os.path.exists(f): n&=~np.load(f)
t=idx[n]; u,inv=np.unique(t,return_inverse=True); K['pos']=e64(pos[u]); K['col']=e64(col[u]); K['idx']=e64(inv.reshape(-1,3).astype(np.uint16)); K['i32']=0; K['bg']=[122,108,94]; W=json.load(open(D+'walk2.json')); assert (W['nx'],W['nz'])==(K['walk']['nx'],K['walk']['nz']); K['walk']['bits']=W['bits']; K['walk']['zone']=W['zone']; print('kabuk ucgen',len(idx),'->',len(t)); s=s[:a]+'window.__KSHELL='+json.dumps(K,separators=(',',':'))+';\n'+s[b:]
# 4) metinler
rep("loading:{tr:'Tarama yükleniyor…',en:'Loading the scan…'}","loading:{tr:'İç mekân yükleniyor…',en:'Loading the interior…'}, loadFail:{tr:'İç mekân yüklenemedi',en:'The interior did not load'}, loadFail2:{tr:'İnternet bağlantısını denetleyip sayfayı yenileyin.',en:'Check your connection and reload the page.'}")
rep("loadingFull:{tr:'Tam çözünürlük doku (8192 × 6816) · ≈ 20 MB',en:'Full-resolution texture (8192 × 6816) · ≈ 20 MB'}","loadingFull:{tr:'Bilgisayar sürümü · ≈ %d MB',en:'Computer version · ≈ %d MB'}"%(round(sz['full']/1e6),round(sz['full']/1e6)))
rep("loadingLite:{tr:'Telefon sürümü (4096 × 3408) · ≈ 12 MB',en:'Phone version (4096 × 3408) · ≈ 12 MB'}","loadingLite:{tr:'Telefon sürümü · ≈ %d MB',en:'Phone version · ≈ %d MB'}"%(round(sz['lite']/1e6),round(sz['lite']/1e6)))
i=s.index("scanGap:{tr:'"); j=s.index("'},",i)+3
s=s[:i]+"""scanGap:{tr:'Naos taramada yok; kapısının ardında ölçülere göre kurulmuş yalın bir kabuk görünür. Tarama, Doğancan Işık’ın fotoğraflarıyla keskinleştirildi. İç narteksin alt mermerleri ile zemininin çoğu, batı bölümünün duvarları ve kapı kanatları tahmindir; gerçek taş ve mermer örnekleriyle tamamlandı.',
          en:'The naos is not in the scan; behind its doorway is a plain shell built from measurements. The scan was sharpened with Doğancan Işık’s photographs. The lower marble and most of the floor of the inner narthex, the walls of the west bay and the door leaves are estimates, completed with samples of the real stone and marble.'},"""+s[j:]
rep("Taranan L için yatay ölçek ve yerleşimin dayanağı; iç turdaki tüm görüntüler.","Taranan L için yatay ölçek ve yerleşimin dayanağı; iç turun biçimi ve temel dokusu.")
rep("Horizontal authority for the scanned L; every image in the interior tour.","Horizontal authority for the scanned L; the shape and base texture of the interior tour.")
rep("Dış model v1.3 fotoğraf kontrolü (p01–p16; 2024–2026).</li>","Dış model v1.3 fotoğraf kontrolü (p01–p16; 2024–2026). İç mekân: 23 fotoğraf taramadaki yerlerine oturtuldu.</li>")
rep("Exterior model v1.3 photo check (p01–p16; 2024–2026).</li>","Exterior model v1.3 photo check (p01–p16; 2024–2026). Interior: 23 photographs aligned to the scan.</li>")
rep("<li>Tarama dokusu iç turda değiştirilmeden gösterilir; dış model gündüz kil kütledir.","<li>İç turda tarama dokusu fotoğraflarla keskinleştirildi, renkleri eşitlendi; insanlar ve cam korkuluklar çıkarıldı. Taramada basık kalan iki kubbe fotoğraflardan ölçülen yüksekliğe getirildi: parekklesion kubbesi zeminden yaklaşık 10,9 m, iç narteksin güney kubbesi yaklaşık 11,4 m. Dış model gündüz kil kütledir.")
rep("<li>The scan texture is shown unaltered in the interior tour; the exterior is a daylight clay massing.","<li>In the interior tour the scan texture was sharpened with photographs and its colours balanced; people and glass barriers were removed. Two domes left flat in the scan were raised to the height measured from the photographs: the parekklesion dome about 10.9 m above the floor, the south dome of the inner narthex about 11.4 m. The exterior is a daylight clay massing.")
rep("<h3>Doğrulanmamış</h3><ul>","<h3>Doğrulanmamış</h3><ul><li>İç mekânda kaynağı olmayan, gerçek taş ve mermer örnekleriyle tamamlanan yerler: iç narteksin alt mermer levhaları ve zemininin çoğu, batı bölümünün duvarları, kapı kanatları, sütunların görünmeyen yüzleri. İç narteksin güney kubbesinde kuzeydeki dilimlerin bir bölümü aynı kubbenin görünen dilimlerinden tekrarlandı. Kuzey kubbesi taramadaki gibi bırakıldı. Parekklesion girişindeki kemerlerin batı yüzü taramada parçalıdır; tamamlanmadı.</li>")
rep("<h3>Unverified</h3><ul>","<h3>Unverified</h3><ul><li>Interior areas with no source, completed with samples of the real stone and marble: the lower marble slabs and most of the floor of the inner narthex, the walls of the west bay, the door leaves, the unseen sides of the columns. In the south dome of the inner narthex, some of the northern flutes repeat visible flutes of the same dome. The north dome is left as it is in the scan. The west face of the arches at the parekklesion entrance is fragmentary in the scan and was not completed.</li>")
open(p,'w',encoding='utf-8').write(s); print('sayfa',len(s),'model MB',mb('full'),mb('lite'))
