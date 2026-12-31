"""Boğaz Taksi banner'ı: projeler sayfasındaki oyun kartı (16:9) ve ana sayfadaki Games kutusu (16:10).
Kullanım (depo kökünde):  python3 og-src/bogaz_taksi_banner.py   -> og/kart/bogaz-taksi-2.jpg, og/kart/oyunlar.jpg
Çizim oyunun logosundan elle vektöre çevrildi; yazı tipi (Zilla Slab) bogaz_taksi.html içinden alınır.
Görsel değişince yeni dosya adı kullan: telefonlar eskisini hafızasında tutar. Gerekenler: pillow, playwright (chromium)."""
import io,math,re
from PIL import Image
from playwright.sync_api import sync_playwright
FONT='@font-face{font-family:Z;font-weight:700;src:url('+re.search(r'font-family:"Zilla Slab";font-style:normal;font-weight:700;font-display:swap;src:url\((data:[^)]+)\)',open('bogaz_taksi.html',encoding='utf-8').read())[1]+')}'
N='#0D2140'
# tekne: logo koordinatları (340x380)
BOAT=f'''<g id="boat" stroke-linejoin="round">
<path fill="{N}" d="M50 274C49 262 56 251 68 247L86 240 101 222C93 221 90 217 91 211 92 204 98 201 106 198L150 185 145 173C143 166 146 164 152 163L160 162.500C164 162.500 166 164 168 167L178 178C204 173 224 176 240 189L252 199.500C280 193 308 190 336 190 338 200 334 212 326 226 316 244 300 262 284 276L262 304 70 304C56 298 51 286 50 274Z"/>
<path fill="#F28C0A" d="M58 274C86 266 170 247 205 243.500 217 243 226 245 233 248 214 250 200 256 186 263L157 276C142 270 122 266 104 271 90 275 78 284 62 286.500 59 283 58 279 58 274Z"/>
<path fill="#FBC012" d="M58 271C58 262 63 256 72 253 130 237 240 204 331 199 330 202 329 204 327 206 300 210 262 220 238 226 180 238 100 258 58 271Z"/>
<path fill="#FFE08A" d="M66 257C100 243 230 204 331 199L330 201.500C240 208 140 238 66 257Z"/>
<path fill="#F28C0A" d="M240 226C262 218 292 207 327 205 320 220 309 236 297.500 246 303 234 306 226 305 222 303 217 296 217.500 286 218.500 268 220.500 254 223 240 226Z"/>
<path fill="#FBC012" d="M100 211C130 201 160 190 186 185 198 183 208 184.500 217 187 196 187 172 193 154 201 138 208 128 218 120 230.500L101 236.500C109 229 113.500 222 113 217 112 212 106 211 100 211Z"/>
<path fill="#1E90BC" d="M151 210 180 200.500 191 212 158 220Z"/><path fill="#37B6C9" d="M190 198 228 194 239.500 201.500 200 210Z"/><path fill="#A9E3E8" d="M190 198 228 194 239.500 201.500 224 202C212 197 200 198 193 201Z"/>
<path fill="#FBC012" d="M153 173.500 161 171.500 169 180 158 183Z"/></g>'''
GULL=f'''<g id="gull"><path fill="{N}" d="M46 16C66 34 90 38 118 43 140 47 152 64 161 76 172 62 178 50 196 41 218 33 240 24 258 9 259 26 252 42 238 52 226 60 212 58 200 79 206 82 206 85 212 87 219 91 221 98 219 106.500 210 104 202 104 196 107 184 114 172 125 140 126 134 128 131 134 128 134.500 114 135 98 126 96 115.500 108 113 118 112 128 103 118 95 114 78 98 70 70 64 46 48 46 16Z"/>
<path fill="#fff" d="M62 32C82 44 102 45 120 51 140 58 146 84 168 87.500 180 88 194 82 201 92 204 95 209 95 210 97 198 96 188 104 176 107 164 110 154 109 144 109.500 150 104 154 100 158 96 146 82 130 62 110 57 90 52 72 44 62 32Z"/>
<path fill="#A5D3E8" d="M56 31C74 48 98 52 122 60 138 68 146 84 158 96.500L144 109.500C166 112 180 104 194 99 180 112 166 119 138 119 130 120 128 126 124 126.500 116 126 112 124 108 120.500 122 119 136 112 142 102 126 92 118 72 104 63 82 58 62 48 56 31Z"/>
<path fill="#A5D3E8" d="M248 24C230 40 200 44 188 54 178 64 174 72 168 80L190 77C198 62 208 54 224 50 236 46 244 36 248 24Z"/><ellipse cx="190.500" cy="91" rx="3" ry="2.200" fill="{N}"/></g>'''
def cami(x,y,s,c):  # büyük kubbe + minareler (taban y)
    m=lambda dx,h:f'<path d="M{dx-3} 0V{-h}L{dx-5} {-h}V{-h-4}H{dx-2.6}V{-h-22}L{dx} {-h-42} {dx+2.6} {-h-22}V{-h-4}H{dx+5}V{-h}H{dx+3}V0Z"/>'
    return f'''<g transform="translate({x} {y}) scale({s})" fill="{c}"><path d="M-78 0V-26H-66C-66-38-56-46-46-46-44-58-34-64-28-66A30 30 0 0 1-2-94V-104H2V-94A30 30 0 0 1 28-66C34-64 44-58 46-46 56-46 66-38 66-26H78V0Z"/>{m(-92,86)}{m(92,86)}{m(-60,70)}{m(60,70)}</g>'''
def galata(x,y,s,c,w='#FFD98A'):
    return f'''<g transform="translate({x} {y}) scale({s})"><path fill="{c}" d="M-24 0-21-92H-26V-102H-22V-122H-26V-128L0-186V-200H0L0-186 26-128V-122H22V-102H26V-92H21L24 0Z"/><path stroke="{c}" stroke-width="2.500" d="M0-184V-206"/><g fill="{w}"><path d="M-15-119h5v13h-5zM-5-119h5v13h-5zM5-119h5v13H5z"/><path d="M-4-76h7v14h-7zM-4-44h7v14h-7z"/></g></g>'''
def kiz(x,y,s,c,w='#FFD98A'):
    return f'''<g transform="translate({x} {y}) scale({s})"><path fill="{c}" d="M-52 0C-50-10-40-14-34-14V-34H-14V-72H-18V-78H-12V-92H-15L0-122V-138H1.500V-122L16-92H13V-78H19V-72H15V-34H36V-14C44-14 52-10 54 0Z"/><path fill="{w}" d="M-4-66h8v14h-8zM-26-28h6v9h-6zM20-28h6v9h-6z"/></g>'''
def kopru(x,y,s,c,sw=6,L=560,h=230,d=70):
    # iki kuleli asma köprü, taban y, sol kule x
    a=[]
    for tx in (0,L):
        a.append(f'<path d="M{tx-15} 0V{-h}M{tx+15} 0V{-h}M{tx-15} {-h+14}H{tx+15}M{tx-15} {-h+80}H{tx+15}M{tx-15} {-d-26}H{tx+15}" stroke-width="{sw*1.5}"/>')
    cab=lambda t:-h+ (h-d-14)*(1-(2*t-1)**2)
    pts=' '.join(f'{L*t/40:.1f},{cab(t/40):.1f}' for t in range(41))
    a.append(f'<polyline points="{pts}" stroke-width="{sw*.8}"/><path d="M0 {-h}-300 {-d}M{L} {-h} {L+300} {-d}" stroke-width="{sw*.8}"/><path d="M-1100 {-d+20}Q{L/2} {-d-16} {L+400} {-d+8}" stroke-width="{sw*2.2}"/>')
    for i in range(1,28): a.append(f'<path d="M{L*i/28:.1f} {cab(i/28):.1f}V{-d-2}" stroke-width="{sw*.3}"/>')
    return f'<g transform="translate({x} {y}) scale({s})" fill="none" stroke="{c}">{"".join(a)}</g>'
def dalga(y,a,l,f,W=1600,H=1100,ph=0,st=None,sw=0):
    p=f'M{-l+ph} {y}'
    x=-l+ph
    while x<W+l:
        p+=f'C{x+l*.25:.0f} {y-a} {x+l*.42:.0f} {y-a} {x+l*.55:.0f} {y-a*.15:.0f}S{x+l*.85:.0f} {y+a*.55:.0f} {x+l:.0f} {y}'
        x+=l
    return f'<path fill="{f}" d="{p}V{H}H{-l+ph}Z"'+(f' stroke="{st}" stroke-width="{sw}"' if st else '')+'/>'
def vapur(x,y,s):
    pen=lambda y,n,x0,dx,w=9,h=9:''.join(f'<rect x="{x0+i*dx}" y="{y}" width="{w}" height="{h}" rx="1.5"/>' for i in range(n))
    return f'''<g transform="translate({x} {y}) scale({s})" stroke-linejoin="round">
<g stroke="{N}" stroke-width="7"><path fill="#FBC012" d="M150-104H188L184-60H152Z"/><path fill="#fff" d="M62-66H262L272-40H54Z"/><path fill="#fff" d="M30-42H296L306-12H22Z"/><path fill="#fff" d="M232-92H262L270-64H230Z"/><path fill="{N}" d="M4-14H330C326 6 312 24 300 32H34C18 22 8 6 4-14Z"/></g>
<path fill="{N}" d="M149-108H190L189-94H150Z"/><g fill="{N}">{pen(-58,11,76,16,9,10)}{pen(-33,15,42,17,10,11)}<path d="M238-86H258L262-74H237Z"/></g><path fill="#F28C0A" d="M10-2H325L321 5H13Z"/><path stroke="{N}" stroke-width="4" d="M96-66V-112M96-108L62-68M96-108L140-68"/><path fill="#E8542B" d="M96-114h22l-5 6 5 6H96z"/></g>'''
def baslik(x,y,fs,rot=-4,ik=1,lh=.86):
    def ln(t,dx,dy,f):
        base=f'font-family="Z" font-weight="700" font-size="{fs}" letter-spacing="{-fs*.018}" x="{dx}" y="{dy}" stroke-linejoin="round"'
        return (f'<text {base} transform="translate({fs*.035} {fs*.055})" fill="{N}" stroke="{N}" stroke-width="{fs*.17}">{t}</text>'
                f'<text {base} fill="{N}" stroke="{N}" stroke-width="{fs*.17}">{t}</text><text {base} fill="{f}">{t}</text>')
    return f'<g transform="translate({x} {y}) rotate({rot})">{ln("Boğaz",0,0,"#fff")}{ln("Taksi",fs*.42,fs*lh,"url(#tk)")}</g>'
def sahne(W,H,ufuk,gun,bt,gl,ti,vp,ek=''):
    isin=''.join(f'<path d="M{gun[0]} {gun[1]} L{gun[0]+1700*math.cos(a-.055):.0f} {gun[1]+1700*math.sin(a-.055):.0f} L{gun[0]+1700*math.cos(a+.055):.0f} {gun[1]+1700*math.sin(a+.055):.0f}Z"/>' for a in [math.pi+ i*math.pi/14 for i in range(0,15)])
    s1,s2='#E08A3C','#B4532F'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8542B"/><stop offset=".42" stop-color="#F98A2E"/><stop offset=".78" stop-color="#FFC04A"/><stop offset="1" stop-color="#FFE7A6"/></linearGradient>
<linearGradient id="tk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE070"/><stop offset=".55" stop-color="#FBC012"/><stop offset="1" stop-color="#F6A10C"/></linearGradient></defs>
<rect width="{W}" height="{ufuk+4}" fill="url(#sky)"/><g fill="#FFF1C4" opacity=".17">{isin}</g>
<circle cx="{gun[0]}" cy="{gun[1]}" r="{gun[2]}" fill="#FFF3CC"/><circle cx="{gun[0]}" cy="{gun[1]}" r="{gun[2]+34}" fill="#FFF3CC" opacity=".3"/>
<g fill="#FFE3A0" opacity=".85"><path d="M{W-250} 96h210c0-22-26-30-44-20-8-26-52-28-62-4-22-12-46-2-46 12-22-6-50 0-58 12z"/></g>
{kopru(W-560,ufuk+6,1.02,s1,7,L=470,h=236,d=66)}
<path fill="{s1}" d="M0 {ufuk-34}C120 {ufuk-66} 240 {ufuk-58} 360 {ufuk-40}S620 {ufuk-24} 760 {ufuk-14}L{W} {ufuk-30}V{ufuk+6}H0Z"/>
{cami(150,ufuk-40,1.15,s2)}{cami(470,ufuk-20,.8,s2)}{galata(690,ufuk-6,.98,s2,'#FFE08A')}
<path fill="{s2}" d="M0 {ufuk-46}h40v-10h34v12h60v-8h50v10h70v-12h38v14h64v-6h44v10h70v-10h40v12h66v-8h36v10h60v-6h40v12h50V{ufuk+6}H0Z"/>
{kiz(W-250,ufuk+16,1.05,N,'#FFE08A')}
<rect y="{ufuk}" width="{W}" height="{H-ufuk}" fill="#37B6C9"/><g fill="#FFE7A6" opacity=".75"><path d="M{gun[0]-150} {ufuk+10}h300l-20 7h-260z M{gun[0]-105} {ufuk+26}h220l-24 7h-180z M{gun[0]-64} {ufuk+42}h140l-20 6h-100z"/></g>
{dalga(ufuk+64,16,330,'#1E9DBE',W,H,60)}{dalga(ufuk+108,20,390,'#1784AE',W,H,-90)}
{ek}{vapur(*vp)}{dalga(vp[1]+vp[2]*20,7,190,'#fff',W,H,-60)}{dalga(vp[1]+vp[2]*20+6,7,190,'#1784AE',W,H,-60)}<g transform="translate({bt[0]} {bt[1]}) scale({bt[2]})"><g stroke="{N}" stroke-width="0"><path fill="#fff" d="M58 262C48 244 28 240 18 252 6 246-12 252-12 268-28 264-44 276-40 290-58 290-70 304-72 326L70 330Z"/><path fill="#8FDCE2" d="M50 276C40 264 26 264 22 276 8 270-4 278-2 292-16 290-28 298-30 314L-34 330H66Z"/><path fill="#fff" d="M46 298C34 292 22 296 20 306 8 304-2 310-4 322L-2 334H66Z"/><circle cx="-20" cy="246" r="6" fill="#fff"/><circle cx="2" cy="232" r="4" fill="#fff"/></g>{BOAT}
<path fill="#fff" d="M262 312C268 288 290 270 312 262 332 256 348 264 352 278 340 272 332 276 334 286 346 284 360 292 362 306L372 322 250 326Z"/><path fill="#8FDCE2" d="M284 316C288 298 300 286 314 282 312 292 318 300 330 300 340 302 346 310 348 320Z"/></g>
{dalga(bt[1]+bt[2]*290,30,430,'#fff',W,H,-20)}{dalga(bt[1]+bt[2]*290+13,30,430,'#12709F',W,H,-20)}{dalga(bt[1]+bt[2]*290+62,24,520,'#0E5585',W,H,120)}
<g transform="translate({gl[0]} {gl[1]}) scale({gl[2]}) rotate(-6 150 80)">{GULL}</g>
{baslik(*ti)}</svg>'''
def ciz(ad,W,H,svg,q=88):
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2)
        g.set_content(f'<style>{FONT}*{{margin:0}}svg{{display:block}}</style>{svg}');g.evaluate('document.fonts.ready');g.wait_for_timeout(500)
        im=Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((W,H),Image.LANCZOS);b.close()
    im.save(ad,quality=q,optimize=True,progressive=True,subsampling=0);print(ad,im.size)
if __name__=='__main__':
    ciz('og/kart/bogaz-taksi-2.jpg',1280,720,sahne(1280,720,430,(872,384,118),(488,52,2.2),(690,16,.66),(66,170,180),(96,560,1.02)))
    ciz('og/kart/oyunlar.jpg',1280,800,sahne(1280,800,478,(872,430,122),(470,96,2.28),(700,30,.7),(66,196,196),(92,622,1.06)))
