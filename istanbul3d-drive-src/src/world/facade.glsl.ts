// Bina cephesi gölgelendiricisi. Pencere düzeni İstanbul haritasınınkidir (istanbul3d-v2/src/cephe.js): kat ≈ 3,1 m; dar dikey pencereli eski ev, balkonlu apartman, geniş pencereli yeni bina, cam giydirme kule.
// Kat yüksekliği, cephe tipi ve balkonlu sütunlar binanın kendi sayısından okunur (vWb.w bitleri: buildings.worker.ts). Pencereler hücre pikselden küçülene kadar görünür kalır, sonra ortalama tona döner.
// Pencereler duvara gömülüdür (bakış açısına göre yan yüzleri görünür, güneş girintiye gölge düşürür),
// camın arkasında oda vardır (iç mekân eşlemesi); duvarda yağmur izi, dip kiri ve sıva lekeleri olur.
// Duvar ve çatı gerçek yüzey dokusudur (yuzey.ts): sıva, beton, kesme taş, bosaj, tuğla, ahşap kaplama, kiremit, metal. Cam fiziksel malzemedir: gökyüzünü, sokağı ve güneşi ışık hesabı yansıtır.
// Çıktılar: gF yüzey · gKb kabartma payı · gCam cam payı · gCe camın eğikliği · gEmis ışıyan yerler
// FACADE_ROOM: camın arkasında oda (Düşük kalite dışında hep) · FACADE_HQ: lekeler ve izler (yalnız bilgisayar).
export const FACADE_GLSL = `
float h1(float n){ return fract(sin(n) * 43758.5453); }
float lumi(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float boxm(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) - smoothstep(b - e, b + e, x); }
float rectm(float x, float y, float x0, float x1, float y0, float y1, vec2 e){ return boxm(x, x0, x1, e.x) * boxm(y, y0, y1, e.y); }
float sbit(float s, float k){ return mod(floor(s / k), 2.0); }
float hash2(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x), f.y); }
vec3 gEmis = vec3(0.0); Yuz gF = Yuz(vec3(1.0), 1.0, vec2(0.0), 0.7, 0.5); float gKb = 1.0; float gCam = 0.0; vec2 gCe = vec2(0.0); float gMet = 0.0;
/* cam: dik bakışta %5, yatık bakışta tam yansıtır */
float camF(vec3 vd){ return 0.05 + 0.95 * pow(1.0 - clamp(vd.z, 0.0, 1.0), 5.0); }
// camın yansıttığı gökyüzü (r: duvar uzayında yansıma yönü, y yukarı); ufuk çizgisinin altı karşı binalar
vec3 skyRefl(vec3 r, float skyline){
  vec3 s = mix(uSkyZ, uSkyH, pow(1.0 - clamp(r.y, 0.0, 1.0), 3.4));
  vec3 city = uSkyH * vec3(0.34, 0.31, 0.28) + uSkyZ * 0.12;
  return mix(city, s, smoothstep(skyline - 0.05, skyline + 0.05, r.y));
}
// cam: yansıyan ışık (dışarı verilen), F = yansıtma oranı
vec3 glassRefl(vec3 vd, float skyline, out float F){
  float cz = clamp(vd.z, 0.0, 1.0); F = 0.05 + 0.95 * pow(1.0 - cz, 5.0);
  vec3 r = normalize(vec3(-vd.x, -vd.y, max(vd.z, 0.02)));
  float sd = max(dot(r, vTL), 0.0);
  return skyRefl(r, skyline) * F + uSunC * uSunA * (pow(sd, 120.0) * 0.35 + pow(sd, 1800.0) * 26.0) * (0.25 + 0.75 * F);
}
// camın arkasındaki oda: q camdaki nokta, bx = (x0, x1, y0, y1), Rd derinlik. hp = çarpılan nokta (z derinlik), face: 0 arka · 1 yan · 2 tavan · 3 zemin
void roomHit(vec2 q, vec3 vd, vec4 bx, float Rd, out vec3 hp, out float face){
  vec2 d = -vd.xy; float dz = max(vd.z, 0.07);
  float tx = (d.x > 0.0 ? bx.y - q.x : q.x - bx.x) / max(abs(d.x), 1e-4);
  float ty = (d.y > 0.0 ? bx.w - q.y : q.y - bx.z) / max(abs(d.y), 1e-4);
  float tz = Rd / dz, t = max(0.0, min(tx, min(ty, tz)));
  hp = vec3(q + d * t, t * dz);
  face = tz <= tx && tz <= ty ? 0.0 : (tx <= ty ? 1.0 : (d.y > 0.0 ? 2.0 : 3.0));
}
vec3 facade(vec3 tint){
  float L = floor(vWf.x + 0.5);
  if (L < -0.5) return tint;                                             // süs parçaları (balkon, saçak, tente): dokusuz
  int li = int(L);
  float kind = floor(vWb.z + 0.5), st = floor(vWb.w + 0.5);
  vec3 col = tint;
  vec2 pw = vec2(length(vec2(dFdx(vUv2.x), dFdy(vUv2.x))), length(vec2(dFdx(vUv2.y), dFdy(vUv2.y)))); float px = max(pw.x, pw.y); // piksel başına metre: duvar boyunca, yukarı; büyüğü
  { bool ahsap = kind > 0.5 && kind < 1.5 && sbit(st, 128.0) > 0.5; bool temel = kind > 0.5 && (kind < 1.5 ? vUv2.y < 0.0 : vUv2.y > 900.0 && h1(floor(vWf.y * 10.0 + 0.5) * 3.7) < 0.62); int yl = temel ? 8 : ahsap ? 14 : li <= 2 ? 6 : li == 3 ? 8 : li == 4 ? 9 : li == 5 ? 10 : li == 6 ? 11 : 12;
    vec2 m = vec2(vUv2.x + vWf.y * 1.7, -vUv2.y), dx = dFdx(vUv2), dy = dFdy(vUv2); dx.y = -dx.y; dy.y = -dy.y;
    if (yl == 6 || yl == 7) gF = yuzN(yl, m, dx, dy, vnoise(vUv2 * 0.35 + vWf.y)); else gF = yuz(yl, m, dx, dy);
    vec4 q = uYm[yl]; float ml = lumi(q.rgb), hue = yl == 6 ? 0.1 : yl == 7 ? 0.15 : yl == 14 ? 0.08 : yl == 12 ? 0.2 : yl == 10 ? 0.4 : yl == 11 ? 0.3 : 0.34;
    col = mix(tint * mix(1.0, lumi(gF.c) / ml, yl == 7 ? 0.45 : yl == 14 ? 0.4 : 0.9), gF.c * (lumi(tint) / ml), hue); if (yl == 12) gMet = 0.35;
    gF.n *= (yl == 8 || yl == 9 ? 0.72 : yl == 14 ? 0.55 : 1.0) * (1.0 - smoothstep(0.05, 0.35, px)); gF.ao = mix(gF.ao, 1.0, smoothstep(0.08, 0.4, px));
    if (temel) col = mix(col, gF.c * vec3(0.95, 0.93, 0.89) * (0.6 + 0.8 * lumi(tint)), 0.6); if (yl == 14) { float u = smoothstep(0.012, 0.06, px); gF.n *= 1.0 - u; gF.ao = mix(gF.ao, 1.0, u); col = mix(col, tint, u); } } // ahşap kaplama: tahta araları yalnız yakında seçilir
  if (kind < 0.5 || kind > 1.5) {
#ifdef FACADE_HQ
    if (px > 0.6) {} else if (kind < 0.5) col *= 0.88 + 0.24 * vnoise(vUv2 * 0.31 + vWf.y); // çatı: hava koşullarından lekeli
    else col *= 0.92 + 0.14 * vnoise(vUv2 * vec2(1.6, 0.35) + vWf.y);     // düz duvar: akıntı izleri
#endif
    if (kind > 1.5) col *= 0.82 + 0.18 * smoothstep(0.0, 2.0, vUv2.y);    // düz duvar: dipte hafif gölge
    return col;
  }
  // ---- pencereler: her duvar kenarına ortalanmış gözler ----
  float seed = floor(vWf.y * 10.0 + 0.5) / 10.0, u = vUv2.x, v = vUv2.y, wh = vWb.x, el = vWb.y;
  bool bal = sbit(st, 1.0) > 0.5, geo = sbit(st, 2.0) > 0.5, shop = sbit(st, 4.0) > 0.5 && el > 4.6 && wh >= 6.0, res = sbit(st, 8.0) > 0.5, eski = sbit(st, 16.0) > 0.5, tower = sbit(st, 32.0) > 0.5, noDoor = sbit(st, 64.0) > 0.5, wood = sbit(st, 128.0) > 0.5; // geo: balkonun kendisi geometri · noDoor: yokuşta zemin katı sokaktan yüksekte kalan göz
  float fh = mod(floor(st / 256.0), 512.0) * 0.01; if (fh < 2.0) fh = 3.1;
  float nb = max(1.0, floor(el / (tower ? 4.0 : eski ? 2.35 : res ? 2.9 : 3.5) + 0.3)), bw = el / nb, kf = fh / 3.1, kg = clamp(fh / 3.2, 0.8, 1.12);
  vec2 pe = pw * 0.75;
  float f = floor(v / fh), fy = fract(v / fh), bx = fract(u / bw), bi = floor(u / bw), kat = floor(wh / fh + 0.5), m4 = mod(bi, 4.0);
  bool bk = bal && el >= 4.0 && f >= 1.0 && sbit(st, m4 < 0.5 ? 131072.0 : m4 < 1.5 ? 262144.0 : m4 < 2.5 ? 524288.0 : 1048576.0) > 0.5, dolu = sbit(st, 2097152.0) > 0.5; // bk: balkonlu sütun (boydan boya kapı-pencere) · dolu: kâgir korkuluk
  float yr = min(bk ? 1.02 : eski ? 0.52 : res ? 0.74 : 1.12, bw * 0.44), y0 = bk ? 0.12 : (eski ? 0.88 : 0.82) * kf, y1 = (eski ? 2.46 : 2.32) * kf, gw = 2.0 * yr, gh = y1 - y0, wfrac = gw * gh / (bw * fh);
  float fade = smoothstep(0.24, 0.58, max(pw.x / bw, pw.y / fh));
  float nearF = 1.0 - smoothstep(0.025, 0.09, px);                       // ince ayrıntılar yalnız yakında
  float deep = 1.0 - smoothstep(0.07, 0.22, px);                         // girinti derinliği uzakta sıfıra iner
  vec3 vd = normalize(vTV); vd.z = max(vd.z, 0.04);
  vec2 slope = vd.xy / max(vd.z, 0.24);                                  // bakış eğimi (çok yatık açıda sınırlı)
  float sunW = uSunA * smoothstep(0.02, 0.2, vTL.z);                     // bu duvara güneş ne kadar vuruyor
  if (!tower) col *= mix(vec3(0.94, 0.96, 0.99), vec3(1.04, 1.0, 0.95), h1(floor(el * 50.0 + 0.5) * 0.377 + seed * 1.7)); // duvardan duvara küçük ton farkı
#ifdef FACADE_HQ
  // sıva lekeleri, saçak altı akıntılar, dipte sıçrama kiri
  if (!tower) { float wn = 0.5, wn2 = 0.5; if (px < 0.3) { wn = vnoise(vec2(u, v) * 0.33 + seed * 13.0); if (v < 1.6 || v > wh - 2.7) wn2 = vnoise(vec2(u * 2.6, v * 0.45) + seed * 7.0); }
    float dirt = wood ? 0.6 : 1.0;
    col *= 0.93 + 0.14 * wn;
    col = mix(col, col * vec3(0.80, 0.77, 0.73), smoothstep(wh - 2.6, wh - 0.4, v) * wn2 * 0.55 * dirt);
    col = mix(col, col * vec3(0.70, 0.67, 0.62), (1.0 - smoothstep(0.0, 1.5, v)) * (0.35 + 0.5 * wn2) * dirt); }
#endif
  if (uNight > 0.01) gEmis += col * vec3(1.0, 0.60, 0.30) * uNight * (0.03 + 0.24 * exp(-max(v, 0.0) / 5.5)); // gece: sokak lambaları cephenin altını ısıtır
  vec3 avg = mix(col, vec3(0.045, 0.052, 0.064), 0.78 * wfrac) * (bal ? 0.96 : 1.0);
  if (!tower) col *= 1.0 - 0.22 * exp(-max(v, 0.0) * 1.1);               // dipte hafif gölge
  if (v < 0.0) {                                                         // yokuşta zemin kat çizgisinin altı: taş kaide; yüksekse bodrum pencereleri
    col *= 0.86 + 0.12 * smoothstep(-0.02, -0.06, v) - 0.3 * boxm(v, -0.05, 0.0, pe.y);
    if (noDoor && bw > 1.6) { float dx = (bx - 0.5) * bw, bar = 1.0 - smoothstep(0.012, 0.012 + pe.x, abs(fract(dx / 0.16 + 0.5) - 0.5) * 0.16);
      col = mix(col, col * 1.35, rectm(dx, v, -0.62, 0.62, -0.92, -0.22, pe));
      col = mix(col, mix(vec3(0.035, 0.04, 0.05), vec3(0.09, 0.085, 0.08), bar * nearF), rectm(dx, v, -0.5, 0.5, -0.8, -0.34, pe)); }
    return col;
  }
  if (wood) col *= 1.0 - 0.13 * mix(0.45, step(fract(v / 0.17), 0.14), nearF);    // ahşap ev: yatay kaplama tahtaları
  if (bw < 1.6) return col;
  if (tower) {                                                           // cam giydirme kule: 4 m'lik gözler, kat boyu cam, ince kayıtlar, kat döşemesi bantları
    float mx = bx * bw, my = fy * fh, k = h1(bi * 3.1 + f * 7.7 + seed), pane = boxm(mx, 0.06 * bw, 0.94 * bw, pe.x) * boxm(my, 0.35, fh - 0.25, pe.y), sub = 1.0 - (1.0 - smoothstep(0.02, 0.02 + pe.x, abs(fract(mx / bw * 3.0 + 0.5) - 0.5) * bw / 3.0)) * nearF; if (v > wh - 0.8) pane = 0.0;
    vec3 gl = mix(vec3(0.03, 0.036, 0.044), col * vec3(0.42, 0.58, 0.70), 0.62 + 0.38 * k);
    float F; vec3 rf = glassRefl(vd + vec3((k - 0.5) * 0.03, (fract(k * 9.0) - 0.5) * 0.03, 0.0), 0.05, F);
    pane *= mix(0.55, 1.0, sub); vec3 tc = mix(col * 0.86, gl * (1.0 - F), pane), ta = mix(col * 0.86, col * vec3(0.42, 0.58, 0.70) * 0.9, 0.62);
    gKb *= 1.0 - pane; gCam = pane * (1.0 - fade); gCe = vec2(k - 0.5, fract(k * 9.0) - 0.5) * 0.02; gEmis += rf * 0.55 * fade;
    if (uNight > 0.01) { float yan = step(k, 0.22 + 0.5 * uLit); gEmis += vec3(0.90, 0.90, 0.86) * uNight * mix((0.18 + 0.5 * fract(k * 37.0)) * yan * pane, 0.62 * 0.43 * (0.22 + 0.5 * uLit), fade); }
    return mix(tc, ta, fade);
  }
  vec3 far = uNight > 0.01 ? vec3(1.0, 0.68, 0.36) * 0.85 * wfrac * uLit * uNight : vec3(0.0);       // uzakta gece ışıltısı: yanan pencerelerin ortalaması
  if (fade >= 1.0) { float Ff; vec3 rff = glassRefl(vd, 0.12, Ff); gEmis += far + rff * wfrac * 0.8; return avg; } // uzakta yalnız ortalama
  vec3 c = col;
  float style = h1(seed * 61.0);                                         // duvar başına cephe tarzı
  vec3 trim = h1(seed * 23.0) < 0.72 ? min(col * 1.22 + 0.02, vec3(0.66)) : col * 0.80; // söve ve denizlik: duvardan açık ya da koyu
  if (h1(seed * 91.0) < 0.3 && el > 5.0) c *= 1.0 - 0.38 * boxm(u, 0.24, 0.33, pe.x) * nearF; // yağmur borusu
  if (f >= 1.0 && f < kat) {
    float yy = fy * fh, wx = (bx - 0.5) * bw + yr, wy = yy - y0;           // (wx, wy): camın sol alt köşesinden metre
    c *= 1.0 + (eski ? 0.10 : -0.07) * boxm(yy, 0.0, 0.16, pe.y);          // kat silmesi: eski evde ince kabartı, ötekilerde döşeme izi
    float fwm = res ? 0.075 : 0.06;
    bool arch = eski && !wood && style < 0.2;                             // kemerli pencere (eski taş yapılar)
    float k = h1(bi * 7.1 + f * 3.7 + seed), k2 = h1(k * 13.7 + seed);
    vec3 fc = (wood ? (style > 0.5 ? vec3(0.90, 0.88, 0.82) : vec3(0.20, 0.14, 0.10)) : style > 0.76 ? vec3(0.25, 0.17, 0.12) : vec3(0.90, 0.90, 0.88)) * 0.74; // doğrama: ahşap / beyaz
    // ---- duvar düzlemindeki süsler: söve, denizlik ve gölgesi ----
    c = mix(c, trim, rectm(wx, wy, -0.15, gw + 0.15, -0.12, gh + 0.17, pe) * 0.88);
    if (!bk) { c = mix(c, trim * 1.05, rectm(wx, wy, -0.22, gw + 0.22, -0.26, -0.10, pe)); c *= 1.0 - 0.24 * rectm(wx, wy, -0.17, gw + 0.17, -0.48, -0.26, pe); }
#ifdef FACADE_HQ
    if (!bk && wy < -0.26 && px < 0.12) c *= 1.0 - 0.18 * boxm(wx, -0.1, gw + 0.1, pe.x + 0.03) * smoothstep(-1.7, -0.3, wy) * vnoise(vec2(u * 11.0, v * 0.7 + seed)) * (1.0 - fade); // denizlikten akan yağmur izi
#endif
    if (eski && !arch && style > 0.45 && style < 0.72) {                                                     // pencere üstü silme (kornij)
      c = mix(c, trim * 1.05, rectm(wx, wy, -0.26, gw + 0.26, gh + 0.20, gh + 0.32, pe));
      c *= 1.0 - 0.26 * rectm(wx, wy, -0.22, gw + 0.22, gh + 0.12, gh + 0.20, pe);
    }
    // ---- pencere boşluğu: çerçeve ve cam duvardan D kadar içeride ----
    float D = (wood ? 0.07 : eski ? 0.19 : 0.14) * deep, e0 = -fwm, ex1 = gw + fwm, ey1 = gh + fwm, peM = max(pe.x, pe.y);
    vec2 q = vec2(wx, wy) - slope * D;
    float open = rectm(wx, wy, e0, ex1, e0, ey1, pe), inq = rectm(q.x, q.y, e0, ex1, e0, ey1, pe);
    float glass = rectm(q.x, q.y, 0.0, gw, 0.0, gh, pe);
    if (arch) {
      float r = gw * 0.5, ro = r + fwm;
      open *= 1.0 - smoothstep(ro - peM, ro + peM, length(vec2(wx - r, max(wy - (ey1 - ro), 0.0))));
      inq *= 1.0 - smoothstep(ro - peM, ro + peM, length(vec2(q.x - r, max(q.y - (ey1 - ro), 0.0))));
      glass *= 1.0 - smoothstep(r - peM, r + peM, length(vec2(q.x - r, max(q.y - (gh - r), 0.0))));
    }
    if (open > 0.002) {
      // girintinin yan yüzleri: denizlik aydınlık, lento altı karanlık, yanlar güneşe göre
      vec3 rv = q.y < e0 ? vec3(0.56, 0.54, 0.51) * (0.75 + 0.3 * sunW) : q.y > ey1 ? col * 0.48 : col * (0.6 + 0.32 * sunW * step(0.0, q.x < e0 ? vTL.x : -vTL.x));
      // cam: aşağıda koyu, arkasında oda; üstünde gökyüzü yansıması
      float F = camF(vd);
      vec3 gl, lit;                                                      // gündüz görünen · gece ışık yanınca görünen
#ifdef FACADE_ROOM
      vec3 hp; float face; float Rd = 3.0 + 2.4 * k2;
      roomHit(q, vd, vec4(gw * 0.5 - bw * 0.5 + 0.08, gw * 0.5 + bw * 0.5 - 0.08, -y0 + 0.02, fh - y0 - 0.32), Rd, hp, face);
      vec3 wallc = k < 0.2 ? vec3(0.72, 0.62, 0.52) : mix(vec3(0.80, 0.76, 0.68), vec3(0.62, 0.69, 0.72), h1(k * 5.3));
      vec3 rc = face < 0.5 ? wallc : face < 1.5 ? wallc * 0.82 : face < 2.5 ? vec3(0.88, 0.87, 0.84) : vec3(0.36, 0.26, 0.17);
      if (face < 0.5) {                                                  // arka duvar: kapı, tablo ya da dolap
        float fx = hp.x - (gw * 0.5 - bw * 0.5), fyy = hp.y + y0, a = 0.3 + 1.2 * h1(k * 3.9);
        rc = mix(rc, k2 < 0.5 ? vec3(0.40, 0.28, 0.18) : vec3(0.86, 0.85, 0.82), rectm(fx, fyy, a, a + 0.86, 0.0, 2.05, vec2(0.02)));
        rc = mix(rc, 0.25 + 0.6 * vec3(h1(k * 17.0), h1(k * 23.0), h1(k * 31.0)), rectm(fx, fyy, a + 1.25, a + 1.95, 1.25, 1.75, vec2(0.02)));
      }
      vec3 dl = hp - vec3(gw * 0.5, fh - y0 - 0.5, Rd * 0.5);
      gl = rc * (0.05 + 0.34 * exp(-hp.z * 0.95));
      lit = rc * (0.3 + 1.0 / (1.0 + 0.7 * dot(dl, dl)));
#else
      float ty0 = clamp(q.y / gh, 0.0, 1.0);
      gl = mix(vec3(0.035, 0.045, 0.06), vec3(0.09, 0.11, 0.15), ty0 * ty0) * (0.7 + 0.6 * k);
      lit = vec3(0.6);
#endif
      float litOK = 1.0;
      if (k2 < 0.26) {                                                   // iki yana toplanmış perde
        float cv = max(1.0 - smoothstep(gw * 0.19, gw * 0.25, q.x), smoothstep(gw * 0.75, gw * 0.81, q.x));
        vec3 cc = mix(vec3(0.58, 0.56, 0.51), vec3(0.44, 0.37, 0.34), h1(k2 * 31.0)) * (0.84 + 0.16 * sin(q.x * 38.0) * nearF);
        gl = mix(gl, cc * 0.72, cv * 0.9); lit = mix(lit, cc * 0.55, cv * 0.9);
      } else if (k2 < 0.40) {                                            // yarı inik stor
        float by = gh * (0.35 + 0.4 * h1(k2 * 17.0)), bm = smoothstep(by - 0.01, by + 0.01, q.y) * 0.9;
        vec3 bc = vec3(0.46, 0.45, 0.42) * (0.9 + 0.1 * sin(q.y * 60.0) * nearF);
        gl = mix(gl, bc, bm); lit = mix(lit, bc * 0.6, bm);
      } else if (k2 < 0.48 && eski) {                                    // kapalı ahşap panjur
        vec3 sc2 = h1(k2 * 7.0) < 0.5 ? vec3(0.15, 0.25, 0.19) : vec3(0.30, 0.20, 0.13);
        gl = sc2 * (0.78 + 0.22 * mix(0.6, step(0.45, fract(q.y / 0.085)), nearF)) * (1.0 - 0.4 * boxm(q.x, gw * 0.5 - 0.012, gw * 0.5 + 0.012, pe.x));
        litOK = 0.0; F *= 0.15;
      } else if (k2 < 0.70) {                                            // tül perde: yarı saydam, arkası loş; kimi pencerede yalnız alt yarıda
        float cover = k2 < 0.56 ? 1.0 : 1.0 - smoothstep(gh * 0.52, gh * 0.56, q.y);
        vec3 tc2 = vec3(0.52, 0.50, 0.46) * (0.88 + 0.12 * sin(q.x * 42.0 + sin(q.y * 2.3) * 1.4) * nearF);
        gl = mix(gl, tc2 * 0.5, 0.62 * cover); lit = mix(lit, vec3(0.68, 0.66, 0.62), 0.7 * cover);
      }
      gl *= 1.0 - F;
      vec3 rcw = mix(fc, gl, glass);
      float mul = max(boxm(q.x, gw * 0.5 - 0.028, gw * 0.5 + 0.028, pe.x), eski ? boxm(q.y, gh * 0.70, gh * 0.70 + 0.05, pe.y) : gw > 1.9 ? boxm(abs(q.x - gw * 0.5), gw * 0.25 - 0.022, gw * 0.25 + 0.022, pe.x) : 0.0);
      mul *= glass * litOK * (1.0 - smoothstep(0.05, 0.16, px)) * 0.85;                                        // kayıtlar (yalnız yakında)
      rcw = mix(rcw, fc, mul);
      // güneş girintiye gölge düşürür (lento ve yan pervaz)
      float sl = 1.0; if (vTL.z > 0.02) { vec2 sq = q + vTL.xy / vTL.z * D; sl = rectm(sq.x, sq.y, e0, ex1, e0, ey1, pe * 1.5 + 0.012); } if (geo && bk) sl *= 0.75;
      rcw *= mix(1.0, 0.52, (1.0 - sl) * sunW * step(0.001, D)) * (1.0 - 0.25 * (1.0 - deep) * smoothstep(gh - 0.17, gh - 0.02, q.y));
      float gm = glass * inq * open * (1.0 - mul);
      gCam = max(gCam, gm * litOK); gCe = vec2(k - 0.5, k2 - 0.5) * 0.035;
      if (uNight > 0.01 && litOK > 0.5) {                                // gece: ışığı yanan pencere oranı saate göre (uLit); çoğu sıcak sarı, onda biri soğuk beyaz
        float lk = h1(bi * 3.1 + f * 9.7 + seed * 2.0), ha = h1(lk * 91.0);
        if (lk < uLit) gEmis += (ha < 0.62 ? vec3(1.0, 0.56, 0.22) : ha < 0.9 ? vec3(1.0, 0.77, 0.48) : vec3(0.70, 0.84, 1.0)) * (0.45 + 1.0 * h1(lk * 37.0)) * mix(lit, vec3(0.62), smoothstep(0.05, 0.3, px)) * gm * uNight * (1.0 - fade);
      }
      c = mix(c, mix(rv, rcw, inq), open); gKb *= 1.0 - open;               // duvar kabartması cama vurmasın
    }
    if (!bk && !eski && h1(bi * 9.7 + f * 4.1 + seed * 7.0) < 0.10) {     // klima dış ünitesi: pencerenin altında
      float ax = wx - gw * 0.5 + 0.36, ay = wy + 0.80 * kf, am = rectm(ax, ay, 0.0, 0.72, 0.0, 0.48, pe);
      c *= 1.0 - 0.32 * rectm(ax, ay, 0.05, 0.8, -0.12, 0.0, pe);
      c = mix(c, vec3(0.62, 0.63, 0.62) * (0.92 + 0.08 * step(0.5, fract(ay / 0.06))), am);
      c = mix(c, vec3(0.18, 0.19, 0.20), (1.0 - smoothstep(0.15, 0.17 + peM, length(vec2(ax - 0.28, ay - 0.24)))) * am);
    }
    if (bk) {                                                            // balkon: altında gölge, döşeme kenarı ve korkuluk (yakında bunların kendisi geometridir)
      float bxx = boxm(bx * bw, 0.22, bw - 0.22, pe.x);
      c *= 1.0 - 0.30 * bxx * boxm(yy, fh - 0.62, fh, pe.y);
      if (h1(bi * 5.3 + f * 1.9 + seed * 3.0) < 0.10) { float aw = bxx * boxm(yy, fh - 0.75, fh - 0.12, pe.y); c = mix(c, mix(vec3(0.58, 0.56, 0.52), h1(seed * 9.0) < 0.5 ? vec3(0.36, 0.20, 0.12) : vec3(0.14, 0.26, 0.20), step(0.5, fract(u * 2.5))), aw); gCam *= 1.0 - aw; } // çizgili güneşlik
      if (!geo) { float rail = bxx * boxm(yy, 0.20, 1.02, pe.y) * (dolu ? 0.96 : 0.45), dos = bxx * boxm(yy, 0.0, 0.20, pe.y); c = mix(c, dolu ? col * 1.05 : vec3(0.05, 0.054, 0.06), rail); c = mix(c, col * 1.12, dos); gCam *= 1.0 - max(rail, dos); gEmis *= 1.0 - 0.8 * rail; }
    }
  } else if (f < 1.0) {                                                   // zemin kat (ölçüler 3,2 m'lik kata göre; kg kat yüksekliğine oranlar)
    float gy = fy * fh / kg, gx = bx * bw; vec2 pg = vec2(pe.x, pe.y / kg);
    if (shop) {                                                          // dükkân: vitrin, kapı, tabela
      float t = h1(seed * 83.0 + bi * 1.7), t2 = h1(t * 57.3);
      vec3 pal = t < 0.14 ? vec3(0.60, 0.09, 0.07) : t < 0.28 ? vec3(0.05, 0.13, 0.32) : t < 0.42 ? vec3(0.06, 0.28, 0.15) : t < 0.54 ? vec3(0.05, 0.05, 0.06) : t < 0.66 ? vec3(0.80, 0.74, 0.58) : t < 0.78 ? vec3(0.76, 0.34, 0.06) : t < 0.9 ? vec3(0.34, 0.06, 0.11) : vec3(0.05, 0.31, 0.34);
      c *= 0.9; c = mix(c, c * 0.6, boxm(gy, -1.0, 0.12, pg.y));                                               // kaide
      float open = rectm(gx, gy, 0.14, bw - 0.14, 0.12, 2.26, pg);
      vec3 fr = t2 < 0.5 ? vec3(0.09, 0.09, 0.10) : pal * 0.55 + 0.03;                                        // doğrama
      float dR = step(0.5, h1(t * 23.0)), dx0 = mix(0.14, bw - 1.09, dR), dx1 = dx0 + 0.95;
      // vitrin camı duvardan içeride: içerisi bakış açısıyla kayar
      float Ds = 0.12 * deep; vec2 q = vec2(gx, gy) - slope * Ds;
      float inq = rectm(q.x, q.y, 0.14, bw - 0.14, 0.12, 2.26, pg);
      float door = rectm(q.x, q.y, dx0 + 0.05, dx1 - 0.05, 0.14, 2.12, pg);
      float wx0 = mix(dx1 + 0.06, 0.2, dR), wx1 = mix(bw - 0.2, dx0 - 0.06, dR);
      float win = rectm(q.x, q.y, wx0, wx1, 0.56, 2.2, pg), knee = rectm(q.x, q.y, wx0 - 0.06, wx1 + 0.06, 0.12, 0.5, pg);
      bool closed = t2 > 0.91;                                                                               // kepenk kapalı
      vec3 inn, innLit;
#ifdef FACADE_ROOM
      { // dükkânın içi: arka ve yan duvarda raflar, tavanda ışık panelleri, açık renk zemin
        vec3 hp; float face; float Rd = 2.6 + 1.8 * t2;
        roomHit(q, vd, vec4(0.16, bw - 0.16, 0.13, 2.95), Rd, hp, face);
        vec2 sp = face < 0.5 ? hp.xy : vec2(hp.z + 7.0, hp.y);
        float sy = fract((sp.y - 0.2) / 0.42), row = floor((sp.y - 0.2) / 0.42), cell = floor(sp.x / 0.17);
        vec3 wl = mix(vec3(0.82, 0.78, 0.70), pal * 0.5 + 0.35, 0.25);
        vec3 prod = 0.2 + 0.6 * vec3(h1(cell * 1.3 + t * 9.0 + row), h1(cell * 2.1 + t * 5.0 + row * 3.0), h1(cell * 3.7 + t + row * 7.0));
        vec3 shelf = mix(wl, prod, step(0.2, sy) * step(sy, 0.8) * step(0.14, fract(sp.x / 0.17)) * step(h1(cell + row * 11.0 + t), 0.82) * step(sp.y, 2.3));
        shelf = mix(shelf, vec3(0.30, 0.24, 0.18), step(0.86, sy) * step(sp.y, 2.4));
        vec3 rc = face < 1.5 ? shelf * (face < 0.5 ? 1.0 : 0.85) : face < 2.5 ? mix(vec3(0.80), vec3(2.2, 2.1, 1.9), rectm(fract(hp.x / 1.3) * 1.3, fract(hp.z / 1.2) * 1.2, 0.25, 1.05, 0.2, 0.5, vec2(0.03))) : vec3(0.62, 0.60, 0.56) * (0.9 + 0.1 * step(0.5, fract(hp.x / 0.6) ) * step(0.5, fract(hp.z / 0.6)));
        float dp = hp.z;
        inn = rc * (0.2 + 0.3 * exp(-dp * 0.7)); innLit = rc * (0.55 + 0.45 * exp(-dp * 0.3));
        // camın dibinde sergi: alçak tezgâh ve ürünler
        float dsp = rectm(q.x, q.y, wx0, wx1, 0.56, 0.95, pg), dc = floor(q.x / 0.22);
        vec3 dcol = mix(vec3(0.30, 0.24, 0.18), 0.25 + 0.6 * vec3(h1(dc * 1.7 + t), h1(dc * 2.9 + t * 3.0), h1(dc * 4.3 + t * 7.0)), step(0.62, q.y) * step(0.12, fract(q.x / 0.22)) * step(h1(dc + t * 5.0), 0.85) * step(q.y, 0.66 + 0.24 * h1(dc * 3.1 + t)));
        inn = mix(inn, dcol * 0.6, dsp); innLit = mix(innLit, dcol * 0.9, dsp);
      }
#else
      inn = mix(vec3(0.11, 0.085, 0.06), vec3(0.03, 0.035, 0.045), smoothstep(0.5, 2.2, q.y)); innLit = vec3(0.5, 0.42, 0.3);
#endif
      float F = camF(vd);
      vec3 sf = fr; sf = mix(sf, pal * 0.45 + 0.02, knee);
      if (closed) sf = mix(sf, vec3(0.50, 0.51, 0.52) * (0.8 + 0.2 * mix(0.5, step(0.5, fract(q.y / 0.1)), nearF)), rectm(q.x, q.y, 0.18, bw - 0.18, 0.14, 2.22, pg));
      else {
        float gm = max(win, door);
        sf = mix(sf, inn * (1.0 - F), win); sf = mix(sf, (inn * 0.8 + 0.01) * (1.0 - F), door);
        float hx = mix(dx1 - 0.2, dx0 + 0.16, dR); float hd = rectm(q.x, q.y, hx, hx + 0.035, 0.95, 1.4, pg) * nearF; sf = mix(sf, vec3(0.75, 0.74, 0.70), hd);
        gCam = max(gCam, gm * inq * open * (1.0 - hd)); gCe = vec2(t - 0.5, t2 - 0.5) * 0.02;
        float on = step(t2, 0.7);
        gEmis += vec3(1.0, 0.86, 0.66) * innLit * gm * inq * open * (0.10 * (1.0 - uNight) * on + 1.15 * uNight * on) * (1.0 - F); // dükkânın ışığı gündüz de yanar
      }
      float sls = 1.0; if (vTL.z > 0.02) { vec2 sq = q + vTL.xy / vTL.z * Ds; sls = rectm(sq.x, sq.y, 0.14, bw - 0.14, 0.12, 2.26, pg * 1.5 + 0.012); }
      sf *= mix(1.0, 0.55, (1.0 - sls) * sunW * step(0.001, Ds));
      c = mix(c, mix(fr * 0.55, sf, inq), open); gKb *= 1.0 - rectm(gx, gy, 0.08, bw - 0.08, 0.12, 2.94, pg);
      // tabela: renkli zemin, üstünde dükkân adı
      float sg = rectm(gx, gy, 0.08, bw - 0.08, 2.36, 2.94, pg);
      float tu = 0.5 + (gx - bw * 0.5) / (0.58 * 8.0) * uSignDir, tv = (floor(h1(t * 91.7 + seed) * 32.0) + 1.0 - (gy - 2.36) / 0.58) / 32.0;
      float txt = tu > 0.02 && tu < 0.98 ? texture(tSign, vec2(tu, 1.0 - tv)).r * (1.0 - smoothstep(0.05, 0.16, px)) : 0.0;
      vec3 tc = lumi(pal) > 0.3 ? vec3(0.10, 0.08, 0.07) : vec3(0.93, 0.90, 0.82), sc = mix(pal, tc, txt);
      sc = mix(sc, mix(pal, tc, 0.5), (1.0 - rectm(gx, gy, 0.11, bw - 0.11, 2.39, 2.91, pg)) * nearF);         // ince çerçeve
      c *= 1.0 - 0.3 * rectm(gx, gy, 0.08, bw - 0.08, 2.26, 2.36, pg);
      c = mix(c, sc, sg); gEmis += sc * 0.55 * sg * uNight;
    } else {                                                             // konut girişi: taş kaide, kapı ya da parmaklıklı pencere
      c *= 0.92; c = mix(c, c * 0.72, boxm(gy, -1.0, 0.5, pg.y)); c = mix(c, c * 1.18, boxm(gy, 0.5, 0.56, pg.y));
      bool door = !noDoor && el > 3.2 && bi == mod(floor(seed * 10.0 + 0.5), nb);
      if (door) {
        float dx = gx - bw * 0.5, k3 = h1(seed * 7.7);
        vec3 dc = k3 < 0.3 ? vec3(0.20, 0.11, 0.06) : k3 < 0.55 ? vec3(0.07, 0.16, 0.12) : k3 < 0.8 ? vec3(0.10, 0.13, 0.18) : vec3(0.05, 0.05, 0.055);
        c = mix(c, vec3(0.54, 0.52, 0.49), rectm(dx, gy, -0.68, 0.68, 0.0, 2.56, pg));                        // söve
        vec2 q = vec2(dx, gy) - slope * 0.14 * deep;                                                           // kapı sövenin içinde
        float inq = rectm(q.x, q.y, -0.56, 0.56, 0.1, 2.44, pg);
        vec3 d = dc * (1.0 - 0.3 * boxm(q.x, -0.012, 0.012, pg.x));                                              // iki kanat
        float ax = abs(q.x);
        d *= 1.0 - 0.3 * (rectm(ax, q.y, 0.1, 0.45, 0.3, 0.95, pg) + rectm(ax, q.y, 0.1, 0.45, 1.1, 1.85, pg)) * nearF; // tablalar
        d = mix(d, vec3(0.78, 0.68, 0.40), rectm(ax, q.y, 0.03, 0.06, 0.98, 1.12, pg) * nearF);                // kollar
        float tg = boxm(q.y, 2.02, 2.42, pg.y), F = camF(vd);
        d = mix(d, vec3(0.04, 0.05, 0.065) * (1.0 - F), tg); // üst cam
        float dm = rectm(dx, gy, -0.56, 0.56, 0.1, 2.44, pg);
        gCam = max(gCam, tg * inq * dm);
        gEmis += vec3(1.0, 0.72, 0.42) * 0.5 * tg * inq * dm * uNight;
        c = mix(c, mix(vec3(0.54, 0.52, 0.49) * (q.y > 2.44 ? 0.5 : 0.7), d, inq), dm);
        gKb *= 1.0 - dm; c = mix(c, vec3(0.50, 0.49, 0.47), rectm(dx, gy, -0.8, 0.8, 0.0, 0.1, pg));                           // basamak
      } else {
        float wx = gx - bw * 0.5 + yr, wy = gy - 1.0, gh = 1.32;
        c *= 1.0 - 0.3 * rectm(wx, wy, -0.1, gw + 0.1, -0.2, -0.11, pg);
        c = mix(c, trim, rectm(wx, wy, -0.07, gw + 0.07, -0.11, gh + 0.07, pg) * 0.9);
        float Dg = 0.12 * deep; vec2 q = vec2(wx, wy) - slope * Dg;
        float inq = rectm(q.x, q.y, 0.0, gw, 0.0, gh, pg), om = rectm(wx, wy, 0.0, gw, 0.0, gh, pg);
        float F = camF(vd);
        vec3 gl = mix(vec3(0.03, 0.04, 0.05), vec3(0.08, 0.10, 0.13), clamp(q.y / gh, 0.0, 1.0)) * (1.0 - F);
        vec3 wcol = mix(q.y < 0.0 ? vec3(0.54, 0.52, 0.49) : col * 0.5, gl, inq);
        float bars = !res && !eski ? 0.0 : max(step(fract(wx / 0.13), 0.14), max(boxm(wy, 0.28, 0.31, pg.y), boxm(wy, 0.9, 0.93, pg.y)));
        wcol = mix(wcol, vec3(0.02, 0.02, 0.025), bars * nearF * 0.9);                                         // demir parmaklık (duvar hizasında)
        c = mix(c, wcol, om); gKb *= 1.0 - om; gCam = max(gCam, inq * om * (1.0 - bars * nearF * 0.9));
      }
    }
  }
  c *= 1.0 - 0.20 * boxm(v, wh - 0.95, wh - 0.30, pe.y); c *= 1.0 + 0.10 * boxm(v, wh - 0.30, wh + 1.0, pe.y); // saçak: açık bant, altında gölge
  if (fade > 0.0) {                                                      // uzakta: ortalama; camlar gökyüzünü yansıtır, gece yumuşak ışıltı
    float Ff; vec3 rff = glassRefl(vd, 0.12, Ff);
    gEmis += (far + rff * wfrac * 0.8) * fade;
  }
  gCam *= 1.0 - fade;
  return mix(c, avg, fade);
}`;
