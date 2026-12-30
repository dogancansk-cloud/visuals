# Buluttaki tarayıcıda (ekran kartsız) açar, ekran görüntüsü alır.  python3 tools/cek.py <url> <çıktı.png> [js] [en] [boy] [bekle_js]
import sys, time
from playwright.sync_api import sync_playwright
url, cik = sys.argv[1], sys.argv[2]; js = sys.argv[3] if len(sys.argv) > 3 else ''; en = int(sys.argv[4]) if len(sys.argv) > 4 else 1280; boy = int(sys.argv[5]) if len(sys.argv) > 5 else 720; hz = sys.argv[6] if len(sys.argv) > 6 else 'window.hazir'
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio'])
    s = b.new_page(viewport={'width': en, 'height': boy}); s.on('console', lambda m: print('[' + m.type + ']', m.text[:900]) if m.type in ('error', 'warning') or m.text.startswith('#') else None); s.on('pageerror', lambda e: print('[SAYFA HATASI]', str(e)[:1500]))
    t = time.time(); s.goto(url)
    try: s.wait_for_function(hz, timeout=240000)
    except Exception as e: print('HAZIR OLMADI', str(e)[:200]); s.screenshot(path=cik); b.close(); sys.exit(1)
    print('hazir %.1f sn' % (time.time() - t))
    adim = js.split('@@') if js else ['']
    for i, j in enumerate(adim):
        t = time.time()
        if j.strip(): print('js>', s.evaluate(j)); print('  %.1f sn' % (time.time() - t))
        yol = cik if len(adim) == 1 else cik.replace('.png', '_%d.png' % i)
        s.screenshot(path=yol)
    b.close()
