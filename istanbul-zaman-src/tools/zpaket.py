# data/*.bin → data/*.binz (gzip, en yüksek sıkıştırma; mtime sabit, aynı girdi aynı dosyayı verir). .bin dosyaları yayın klasöründen kalkar.
import sys, os, gzip, glob; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import OUT
t = 0
for f in sorted(glob.glob(OUT + '/*.bin')):
    b = open(f, 'rb').read(); z = gzip.compress(b, 9, mtime=0); open(f + 'z', 'wb').write(z); os.remove(f); t += len(z); print(f'{os.path.basename(f)}z {len(b)} → {len(z)}')
print('toplam', t, 'bayt;', sum(os.path.getsize(f) for f in glob.glob(OUT + '/*')), 'bayt (klasör)')
