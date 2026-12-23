# Fenerli Kadın

- `page.html`: oyunun kendisi (Claude'daki artifact ile aynı dosya). Metinler, sahneler, ses eşlemesi (`MIX`) burada.
- `build.py`: `python3 fenerli-kadin-src/build.py` → `fenerli-kadin/index.html`. Derlenmiş dosya elle düzenlenmez.
- Resimler `fenerli-kadin/img`, sesler `fenerli-kadin/snd`.
- `tools/`: sesleri üreten (`snd`, `amb`, `mus`, `sfx`) ve resimleri hazırlayan (`cut`, `bake`, `prep`, `prep2`, `none2`) betikler. Resim betikleri Doğancan'ın Nano Banana asıllarını ister; asıllar depoda değil, Fotoğraflar'da.
