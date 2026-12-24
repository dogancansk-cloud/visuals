"""Kart görseli (1280x720), paylaşım görseli (1200x490 üst bölüm) ve uygulama simgesi: oyunun kendi sahnesinden çekilir.
Kullanım: python3 tools/paint/kapak.py http://localhost:8123/bosphorus-drift/ <çıktı klasörü>"""
import asyncio, io, os, sys
from playwright.async_api import async_playwright
from PIL import Image, ImageFilter
URL, OUT = sys.argv[1], sys.argv[2]; LOGO = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'tex', 'ui_logo.webp')
STAR = ['marti', 'simitci', 'kedi', 'kaptan', 'balikci', 'kopek', 'hamal', 'midyeci', 'tekir', 'guvercin']  # öne çıkacak sıra
# Galata Kulesi'nin dibinde start pozu: kartlar halka platforma dizilir, kamera alçaktan kuleye bakar
POSE = """([pr, dist, fov, look]) => { const b = __bd, t = b.track, K = b.karts, c = b.camera; document.querySelector('#ui').style.display = 'none'; const o = t.point(698, 0), w = t.T.tower, V = o.constructor, r = new V(o.x - w.x, 0, o.z - w.z).normalize(), u = new V(-r.z, 0, r.x);
  const L = K.map((k, i) => [pr.indexOf(k.def.id), i]).sort((a, b) => a[0] - b[0]).map((q) => q[1]); [[4.4, 0.2, 0.30, 1.08], [1.0, -3.2, 0.20, 1.02], [1.2, 3.7, 0.42, 1.02], [-3.0, -6.4, 0.12, 1], [-2.4, 7.2, 0.48, 1]].forEach(([a, s, rot, sc], n) => { const m = K[L[n]].model; m.root.visible = true; m.root.position.set(o.x + r.x * a + u.x * s, o.y + 0.02, o.z + r.z * a + u.z * s); m.root.rotation.set(0, -Math.atan2(r.z, r.x) + rot, 0); m.root.scale.setScalar(sc); if (m.front) m.front.forEach((f) => (f.rotation.y = 0.25)); }); [5, 6, 7].forEach((n) => (K[L[n]].model.root.visible = false));
  c.clearViewOffset && c.clearViewOffset(); c.position.set(o.x + r.x * dist - u.x * 0.9, o.y + 1.7, o.z + r.z * dist - u.z * 0.9); c.fov = fov; c.lookAt(o.x - r.x * 3, o.y + look, o.z - r.z * 3); c.updateProjectionMatrix(); c.updateMatrixWorld(); b.cull(); b.render(); return L.map((i) => K[i].def.id); }"""
AIR = """() => { const b = __bd, c = b.camera, w = b.track.T.tower, A = 135 * Math.PI / 180; document.querySelector('#ui').style.display = 'none'; b.sim(200); c.clearViewOffset && c.clearViewOffset(); c.position.set(w.x + Math.cos(A) * 92, w.y0 + 42, w.z + Math.sin(A) * 92); c.fov = 54; c.lookAt(w.x, w.y0 + 37, w.z); c.updateProjectionMatrix(); c.updateMatrixWorld(); b.cull(); b.render(); }"""
READY = 'window.__bd&&!document.querySelector("#loading")'
async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for name, W, H, dist, fov, look in (('kart', 1280, 720, 10.9, 60, 4.55), ('og', 1200, 490, 10.9, 54, 3.35)):
            pg = await b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=2)
            for _ in range(20):  # rakipler rastgele: dört yıldız bir arada çıkana dek
                await pg.goto(URL + '?skip&auto&noq&tod=0&norender'); await pg.wait_for_function(READY, timeout=170000); await pg.evaluate('__bd.sim(260)'); ids = await pg.evaluate(POSE, [STAR, dist, fov, look])
                if ids[:4] == STAR[:4]: break
            Image.open(io.BytesIO(await pg.screenshot(timeout=120000))).convert('RGB').resize((W, H), Image.LANCZOS).save(os.path.join(OUT, name + '.png')); print(name, ids[:5]); await pg.close()
        pg = await b.new_page(viewport={'width': 1024, 'height': 1024}, device_scale_factor=2); await pg.goto(URL + '?tod=0&noq'); await pg.wait_for_function(READY, timeout=170000); await pg.evaluate(AIR); im = Image.open(io.BytesIO(await pg.screenshot(timeout=120000))).convert('RGB').resize((1024, 1024), Image.LANCZOS).convert('RGBA'); await b.close()
    L = Image.open(LOGO).convert('RGBA'); L = L.crop(L.getbbox()); L = L.resize((960, L.height * 960 // L.width), Image.LANCZOS); d = Image.new('RGBA', L.size, (30, 10, 40, 255)); d.putalpha(L.split()[3].point(lambda v: int(v * .45))); sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.paste(d, (32, 54)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10))); im.alpha_composite(L, (32, 36))
    for n in (1024, 512, 192, 180): im.convert('RGB').resize((n, n), Image.LANCZOS).save(os.path.join(OUT, f'icon-{n}.png'), optimize=True)
asyncio.run(main())
