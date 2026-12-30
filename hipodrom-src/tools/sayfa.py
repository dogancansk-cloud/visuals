# Ekran görüntülerini tek sayfada birleştirir: python sayfa.py cikti.jpg sutun a.png b.png ...
import sys
from PIL import Image
cik, sut = sys.argv[1], int(sys.argv[2]); R = [Image.open(p).convert('RGB') for p in sys.argv[3:]]; W = 1680 // sut
R = [r.resize((W, int(r.height * W / r.width))) for r in R]; H = max(r.height for r in R); sat = (len(R) + sut - 1) // sut
S = Image.new('RGB', (W * sut + 6 * (sut - 1), (H + 6) * sat - 6), (20, 20, 20))
for i, r in enumerate(R): S.paste(r, ((i % sut) * (W + 6), (i // sut) * (H + 6)))
S.save(cik, quality=84); print(S.size)
