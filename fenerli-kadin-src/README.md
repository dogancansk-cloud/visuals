# Fenerli Kadın

- `page.html`: oyunun kendisi (Claude'daki artifact ile aynı dosya). Metinler, sahneler, ses eşlemesi (`MIX`) burada.
- `build.py`: `python3 fenerli-kadin-src/build.py` → `fenerli-kadin/index.html`. Derlenmiş dosya elle düzenlenmez.
- Resimler `fenerli-kadin/img`, sesler `fenerli-kadin/snd`.
- `tools/`: sesleri üreten (`snd`, `amb`, `mus`, `sfx`) ve resimleri hazırlayan (`cut`, `bake`, `prep`, `prep2`, `none2`) betikler. Resim betikleri Doğancan'ın Nano Banana asıllarını ister; asıllar depoda değil, Fotoğraflar'da.

## Yürüyüşler
- `page.html` içinde "WALKING" bölümü. Her sahnenin şeridi (`wk-*` yandan, `bk-*` arkadan) Deniz'in adım çizimlerini yan yana tutar; Sayo (`sw-*`) süzülür, feneri (`lanc`) ayrı sallanır.
- Bir sahnede yürütmek için `draw`/`setScene` seçeneğine `go:[{n:şerit,deck ya da y,x:[nereden,nereye]}]` ve varınca gösterilecek `end:{...}` yazılır; `await arrive()` varmalarını bekler.
- Şeritler: `tools/cut3.py` (yeşil fondan kesme) → `tools/bake3.py` (sahne ışığı). Köprü korkulukları: `canal_front.py`, `dawn_front.py`, `none3.py`.
