// /en/ sayfasını _home/index.html'den üretir:  node _home/en.mjs _home/index.html > _site/en/index.html
import fs from 'fs';
let s = fs.readFileSync(process.argv[2], 'utf8');
const T = 'Doğancan Işık · Istanbul tour guide and 3D history projects';
const D = 'Doğancan Işık: licensed tour guide and digital creator in Istanbul. Interactive 3D models of Hagia Sophia, Topkapi Palace and historic Istanbul, plus browser games.';
s = s.replace('<html lang="tr">', '<html lang="en">')
  .replace(/<title>[^<]*<\/title>/, `<title>${T}</title>`)
  .replace(/(name="description" content=")[^"]*/, `$1${D}`)
  .replace(/(property="og:title" content=")[^"]*/, `$1${T}`)
  .replace(/(property="og:description" content=")[^"]*/, `$1${D}`)
  .replace(/(rel="canonical" href="https:\/\/dogancansk\.com\/)"/, '$1en/"')
  .replace(/(property="og:url" content="https:\/\/dogancansk\.com\/)"/, '$1en/"')
  .replace(/<a id="oneri"[^>]*>.*?<\/a>\n?/, '')
  .replace('class="brand" href="/"', 'class="brand" href="/en/"')
  .replace(/(<button class="lang"[^>]*>)EN</, '$1TR<')
  // data-tr / data-en taşıyan öğelerin görünen metni İngilizce olur
  .replace(/(<(\w+)[^>]*\sdata-tr="[^"]*"\sdata-en="([^"]*)"[^>]*>)[^<]*(<\/\2>)/g, (m, a, t, en, z) => a + en + z)
  .replace(/ data-tr="[^"]*"/g, '').replace(/ data-en="[^"]*"/g, '');
process.stdout.write(s);
