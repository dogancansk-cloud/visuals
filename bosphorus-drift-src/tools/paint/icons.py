"""Eşya, aksesuar ve arayüz simgelerini oyunun kendi 3B modellerinden basar -> assets/icons/*.webp
Kullanım: önce derle ve klasörü yerel sunucuda aç, sonra: python3 tools/paint/icons.py http://localhost:8123/bosphorus-drift/"""
import asyncio, base64, os, sys
from playwright.async_api import async_playwright
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'icons')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 400, 'height': 200}); await pg.goto(sys.argv[1] + '?norender'); await pg.wait_for_function('window.__bd&&!document.querySelector("#loading")', timeout=170000)
        d = await pg.evaluate('__bd.bakeIcons()'); os.makedirs(OUT, exist_ok=True); n = 0
        for k, v in d.items():
            raw = base64.b64decode(v.split(',')[1]); open(os.path.join(OUT, k + '.webp'), 'wb').write(raw); n += len(raw)
        print(len(d), 'simge', n // 1024, 'KB', ' '.join(d)); await b.close()
asyncio.run(main())
