// Efes haritasının görünümü: gökyüzü ve pus, su, arazi dokusu, taş sıraları, kiremit, kapı ve pencereler.
// Hiçbiri doku dosyası değildir: hepsi parça gölgelendiricide (fragment shader) işlemsel olarak çizilir ve uzaklaştıkça kendiliğinden söner.
// Kullanım: const G = gorunumKur({...}); malzeme = G.tas(G.vivid(new THREE.MeshLambertMaterial(...)))

const GURULTU = `
varying vec3 vWp, vRc;
float eh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float en(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(eh(i), eh(i + vec2(1.0, 0.0)), f.x), mix(eh(i + vec2(0.0, 1.0)), eh(i + vec2(1.0, 1.0)), f.x), f.y); }
float ef(vec2 p){ return en(p) * 0.5 + en(p * 2.03 + 7.1) * 0.3 + en(p * 4.01 + 3.7) * 0.2; }
// taş levha döşeme: x = derz (0..1), y = levhanın tonu. en: sıra genişliği, boy: levha boyu (m)
vec2 levha(vec2 p, float en_, float boy){ float r = floor(p.y / en_), fy = fract(p.y / en_), sb = boy * (0.75 + 0.5 * eh(vec2(r, 7.0))), x = p.x / sb + eh(vec2(r, 3.0)) * 5.0, fx = fract(x); float a = min(fy, 1.0 - fy) * en_, b = min(fx, 1.0 - fx) * sb; return vec2(1.0 - smoothstep(0.008, 0.034, min(a, b)), eh(vec2(floor(x), r)) * 0.8 + 0.2 * en(p * 5.0)); }
// yakından bakınca toprak: ince kum ve seyrek çakıl
float cakil(vec2 p, float px){ float f = 1.0 - smoothstep(0.012, 0.07, px); if (f <= 0.0) return 1.0; vec2 h = (p + 0.12 * vec2(en(p * 7.0), en(p * 7.0 + 5.0))) * 4.3, i = floor(h), o = vec2(eh(i), eh(i + 17.0)) * 0.6 + 0.2; float d = length(fract(h) - o), r = 0.04 + 0.11 * eh(i + 5.0), c = step(0.62, eh(i + 31.0)); float tas = c * (1.0 - smoothstep(r * 0.7, r, d)), golge = c * (1.0 - smoothstep(r, r * 1.7, length(fract(h) - o - vec2(0.05, -0.04)))); return 1.0 + f * ((en(p * 14.0) - 0.5) * 0.22 + (en(p * 5.0) - 0.5) * 0.14 - golge * 0.13 * (1.0 - tas) + tas * (0.2 * eh(i + 2.0) - 0.02)); }
//GURULTU_SON
`;
const WP_V = ['#include <common>', '#include <common>\nvarying vec3 vWp, vRc;'], WP_P = ['#include <project_vertex>', '#include <project_vertex>\n{ vec4 wq_ = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n wq_ = instanceMatrix * wq_;\n#endif\n vWp = (modelMatrix * wq_).xyz; vRc = vWp - cameraPosition; }'];

export function gorunumKur({ THREE, SAT, CON, SUN, PHONE }) {
  const U = { yakin: { value: new THREE.Vector3(0, 0, 0) }, yil: { value: 0 }, pay: { value: 0.001 }, saat: { value: 0 }, t: { value: 0 }, gok: { value: new THREE.Color('#9fd0f0') }, gunes: { value: SUN.clone() } };
  // yama zinciri: her yamanın kendi önbellek anahtarı olur (yoksa three.js aynı programı paylaştırır)
  const yama = (m, anahtar, f) => { const once = m.onBeforeCompile, ok = m.customProgramCacheKey ? m.customProgramCacheKey() : ''; m.onBeforeCompile = (sh, r) => { if (once) once(sh, r); f(sh); }; m.customProgramCacheKey = () => ok + '|' + anahtar; return m; };
  const dunya = (sh) => { sh.vertexShader = sh.vertexShader.replace(...WP_V).replace(...WP_P); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + GURULTU); };
  const renkten = (sh, kod) => { sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + kod); };

  // canlılık ve kontrast (bütün malzemelerin tabanı)
  const vivid = (m) => yama(m, 'v', (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <tonemapping_fragment>', `float vL = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(vL), gl_FragColor.rgb, ${SAT.toFixed(3)})); gl_FragColor.rgb = max(vec3(0.0), (gl_FragColor.rgb - 0.18) * ${CON.toFixed(3)} + 0.18);\n#include <tonemapping_fragment>`); });

  // ---- arazi: iki ölçekte benek, yakında ince doku, kıyıda ıslak kum, hafif kabartma ----
  const arazi = (m, o = {}) => yama(m, 'arazi' + (o.duz ? 'd' : ''), (sh) => { dunya(sh); const K = o.duz ? '1.0' : 'smoothstep(-0.02, 0.12, vWp.y)', K2 = o.duz ? '1.0' : 'smoothstep(0.0, 0.4, vWp.y)';
    renkten(sh, `{ vec2 p = vWp.xz; float px = length(fwidth(p)), kara = ${K};
      float n1 = ef(p * 0.018), n2 = ${PHONE ? 'en' : 'ef'}(p * 0.09 + 13.0), yk = 1.0 - smoothstep(0.25, 1.6, px), ince = 0.5; if (yk > 0.0) ince = ${PHONE ? 'en(p * 0.9)' : 'en(p * 0.7) * 0.6 + en(p * 2.3 + 5.0) * 0.4'};
      vec3 c = diffuseColor.rgb * (0.84 + 0.32 * n1) * (0.91 + 0.18 * n2) * mix(vec3(0.95, 1.02, 0.94), vec3(1.09, 0.99, 0.9), smoothstep(0.38, 0.68, n2 * 0.55 + n1 * 0.45)); c *= mix(1.0, 0.85 + 0.3 * ince, yk);
      ${o.duz ? '' : 'c *= 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.6, vWp.y)) * kara;'}
      if (kara > 0.5) c *= cakil(p, px);
      diffuseColor.rgb = mix(diffuseColor.rgb * (0.86 + 0.28 * n2), c, kara); }`);
    if (!PHONE) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
    { vec2 p = vWp.xz * 0.055; float e = 0.5, h0 = ef(p), hx = ef(p + vec2(e, 0.0)), hz = ef(p + vec2(0.0, e));
      vec3 g = vec3(h0 - hx, 0.0, h0 - hz) * 1.25 * ${K2} * (1.0 - smoothstep(6.0, 40.0, length(fwidth(vWp.xz))));
      normal = normalize(normal + (viewMatrix * vec4(g, 0.0)).xyz); }`); });

  // ---- su: dalga kabartması, bakış açısına göre gök yansıması, güneş pırıltısı ----
  const su = (m) => yama(m, 'su', (sh) => { dunya(sh); Object.assign(sh.uniforms, { uT: U.t, uGok: U.gok, uGunes: U.gunes });
    sh.fragmentShader = sh.fragmentShader.replace('//GURULTU_SON', `
    uniform float uT; uniform vec3 uGok; uniform vec3 uGunes; vec3 suEk = vec3(0.0);
    vec2 suG(vec2 p){ float sn = 1.0 - smoothstep(2.0, 16.0, length(fwidth(p))); if (sn <= 0.0) return vec2(0.0); vec2 q1 = p * 0.05 + uT * vec2(0.04, 0.022), q2 = p * 0.13 - uT * vec2(0.035, 0.05); float e = 0.35;
      ${PHONE ? 'float a0 = en(q2) * 1.5; vec2 g = vec2(en(q2 + vec2(e, 0.0)) * 1.5 - a0, en(q2 + vec2(0.0, e)) * 1.5 - a0);' : 'float a0 = en(q1) + 0.5 * en(q2); vec2 g = vec2(en(q1 + vec2(e, 0.0)) + 0.5 * en(q2 + vec2(e, 0.0)) - a0, en(q1 + vec2(0.0, e)) + 0.5 * en(q2 + vec2(0.0, e)) - a0);'} return g * sn; }`);
    renkten(sh, `{ vec2 p = vWp.xz; vec3 V = normalize(cameraPosition - vWp); vec2 g = suG(p); vec3 Nw = normalize(vec3(-g.x * 1.7, 1.0, -g.y * 1.7));
      float fr = pow(1.0 - max(dot(V, Nw), 0.0), 3.0), gl = pow(max(dot(reflect(-uGunes, Nw), V), 0.0), 110.0);
      vec3 c = diffuseColor.rgb * (0.84 + 0.26 * en(p * 0.005 + 3.0)); c = mix(c, uGok, clamp(fr * 0.8, 0.0, 0.72));
      suEk = vec3(1.0, 0.94, 0.8) * gl * 1.3; diffuseColor.rgb = c; diffuseColor.a = mix(diffuseColor.a, 0.97, clamp(fr * 1.3, 0.0, 1.0)); }`);
    if (!PHONE) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
    { vec2 g = suG(vWp.xz); normal = normalize(normal + (viewMatrix * vec4(-g.x, 0.0, -g.y, 0.0)).xyz * 1.1); }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight += suEk;\n#include <opaque_fragment>'); });

  // ---- taş yapılar: örgü sıraları ve derzler, kiremit çatı, yüzeyde hafif lekelenme ----
  const TAS = (modern, isr = false) => `{ ${isr ? 'float is = floor(vIs + 0.5);' : 'float is = 0.0;'} vec3 N = normalize(cross(dFdx(vRc), dFdy(vRc))); float ay = abs(N.y), px = length(fwidth(vRc));
      if (px < 3.0) diffuseColor.rgb *= 0.9 + 0.2 * ef(vWp.xz * 0.3 + vWp.y * 0.17);
      bool kiremit = is < 0.5 && diffuseColor.r > diffuseColor.g * 1.2 && diffuseColor.r > diffuseColor.b * 1.45, tugla = is > 1.5 && is < 2.5; if (kiremit && ay < 0.4) { kiremit = false; tugla = true; }
      vec2 t = normalize(vec2(-N.z, N.x) + vec2(1e-5, 0.0)); float u = dot(vWp.xz - floor(vWp.xz / 48.0) * 48.0, t);
      if (is > 0.5 && is < 1.5) { float f = 1.0 - smoothstep(0.006, 0.06, px); if (f > 0.0) { vec2 q = ay < 0.6 ? vec2(u, vWp.y) : vWp.xz; float d = en(q * 1.7 + 0.8 * en(q * 4.0)); diffuseColor.rgb *= mix(1.0, (1.0 - 0.13 * smoothstep(0.42, 0.5, d) * (1.0 - smoothstep(0.5, 0.58, d))) * (0.94 + 0.12 * en(q * 9.0)), f); } }      // damarlı düz mermer
      else if (is > 4.5) { }
      else if (is > 3.5) { float f = 1.0 - smoothstep(0.01, 0.1, px); diffuseColor.rgb *= mix(1.0, 0.86 + 0.28 * en(vec2(u * 14.0 + vWp.x * 3.0, vWp.y * 1.6)), f); }
      else if (is > 2.5 && ay < 0.75) { vec2 q = vec2(u, vWp.y) * vec2(2.1, 2.9), i = floor(q), o; float d1 = 9.0, d2 = 9.0, id = 0.0, f = 1.0 - smoothstep(0.03, 0.22, px); if (f > 0.0) { for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) { o = i + vec2(float(a), float(b)); float w = length(q - o - vec2(eh(o), eh(o + 41.0)) * 0.8 - 0.1); if (w < d1) { d2 = d1; d1 = w; id = eh(o + 9.0); } else d2 = min(d2, w); }
        float hrc = 1.0 - smoothstep(0.03, 0.13, d2 - d1), tg = step(0.8, id); vec3 ts = diffuseColor.rgb * (0.72 + 0.5 * id); ts = mix(ts, vec3(0.42, 0.17, 0.1), tg * 0.62); diffuseColor.rgb = mix(diffuseColor.rgb, mix(ts, diffuseColor.rgb * 0.78, hrc), f); } }      // moloz taş, arada tuğla
      else if (tugla && ay < 0.75) { float v = vWp.y, sr = floor(v / 0.105), fu = fract(u / 0.36 + 0.5 * mod(sr, 2.0)), fv = fract(v / 0.105), f = 1.0 - smoothstep(0.012, 0.06, px), f2 = 1.0 - smoothstep(0.1, 0.9, px), dz = max(1.0 - smoothstep(0.1, 0.26, min(fv, 1.0 - fv)), 1.0 - smoothstep(0.02, 0.06, min(fu, 1.0 - fu)));
        vec3 tb = diffuseColor.rgb * (0.82 + 0.36 * eh(vec2(floor(u / 0.36 + 0.5 * mod(sr, 2.0)), sr))); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(0.5, 0.41, 0.31), 0.3), mix(tb, vec3(0.52, 0.44, 0.35), dz * 0.75), f); diffuseColor.rgb *= mix(1.0, (0.84 + 0.3 * en(vec2(u * 0.7, v * 0.5))) * (0.9 + 0.2 * step(0.5, fract(v / 1.26))), f2); }
      else if (kiremit && ay > 0.1 && ay < 0.985) { float s = vWp.y / max(0.18, sqrt(1.0 - ay * ay)), f1 = 1.0 - smoothstep(0.03, 0.22, px), f2 = 1.0 - smoothstep(0.12, 1.0, px), f3 = 1.0 - smoothstep(0.5, 3.2, px), kaba = abs(fract(u / 1.38) - 0.5) * 2.0;
        float sirt = abs(fract(u / 0.46) - 0.5) * 2.0, sira = fract(s / 0.42);
        if (f1 > 0.0) diffuseColor.rgb *= mix(1.0, (0.74 + 0.38 * (1.0 - sirt * sirt)) * (0.86 + 0.16 * smoothstep(0.0, 0.25, sira)) * (0.9 + 0.2 * eh(floor(vec2(u / 0.46, s / 0.42)))), f1);
        if (f2 > 0.0) diffuseColor.rgb *= mix(1.0, (0.87 + 0.2 * (1.0 - kaba * kaba)) * (0.8 + 0.36 * en(vec2(u * 1.7, s * 0.22) + 3.0)), f2 * (1.0 - f1 * 0.7));
        if (f3 > 0.0) diffuseColor.rgb *= mix(1.0, 0.8 + 0.38 * en(vec2(u * 0.33, s * 0.5) + 11.0), f3); }
      else if (ay < 0.4) { ${modern ? `float f = 1.0 - smoothstep(0.06, 0.5, px), kat = fract((vWp.y - 0.9) / 3.0), aks = fract(u / 2.9);
        float w = step(0.3, kat) * step(kat, 0.72) * step(0.24, aks) * step(aks, 0.74) * step(0.25, eh(floor(vec2(u / 2.9, (vWp.y - 0.9) / 3.0))));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.07, 0.1), w * f * 0.82);`
    : `float v = vWp.y, sr = floor(v / 0.62), fu = fract(u / 1.3 + 0.5 * mod(sr, 2.0)), fv = fract(v / 0.62), f = 1.0 - smoothstep(0.03, 0.2, px);
        float derz = max(1.0 - smoothstep(0.0, 0.07, min(fv, 1.0 - fv)), (1.0 - smoothstep(0.0, 0.035, min(fu, 1.0 - fu))) * 0.8);
        float acik = dot(diffuseColor.rgb, vec3(0.333));
        diffuseColor.rgb *= mix(1.0, (1.0 - derz * mix(0.3, 0.17, smoothstep(0.35, 0.8, acik))) * (0.93 + 0.14 * eh(vec2(floor(u / 1.3 + 0.5 * mod(sr, 2.0)), sr))), f);
        if (px < 1.4) diffuseColor.rgb *= mix(1.0, (0.88 + 0.24 * en(vec2(u * 0.9, v * 0.13))) * (0.95 + 0.1 * en(vec2(u * 0.3, v * 1.2))), (1.0 - smoothstep(0.15, 1.4, px)) * (1.0 - f * 0.5));`} }
      else if (ay >= 0.985) { ${modern ? '' : `float f = 1.0 - smoothstep(0.05, 0.42, px); if (f > 0.0) { vec2 lv = levha(vec2(vWp.x * 0.966 + vWp.z * 0.259, -vWp.x * 0.259 + vWp.z * 0.966), 1.05, 1.6); diffuseColor.rgb *= mix(1.0, (1.0 - lv.x * 0.34) * (0.87 + 0.22 * lv.y), f); }`} } }`;
  const tas = (m) => yama(m, 'tas', (sh) => { dunya(sh); renkten(sh, TAS(false)); });
  const bina = (m) => yama(m, 'bina', (sh) => { dunya(sh); renkten(sh, TAS(true)); });

  // ---- sıradan evler (InstancedMesh): kiremit, sıva lekesi, kapı ve pencere. o: { ara, pw, ph, py, sik, kat2, delik } ----
  const ev = (m, ad, o) => yama(m, 'ev-' + ad, (sh) => { dunya(sh); Object.assign(sh.uniforms, { uYil: U.yil, uPay: U.pay });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; varying vec3 vSc; varying float vRn; varying vec2 vGz;\n#ifdef USE_INSTANCING\nattribute vec4 aOmur; uniform float uYil; uniform float uPay;\n#endif').replace('#include <begin_vertex>', `#include <begin_vertex>
      vSc = vec3(1.0); vRn = 0.5; vGz = vec2(0.7);
      #ifdef USE_INSTANCING
        vSc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vRn = (floor(fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453) * 4096.0) + 0.5) / 4096.0;
      #endif
      #ifdef USE_INSTANCING
        vGz = aOmur.zw;                                    // iki uzun yüzün önündeki toprak, evin tabanına göre (kapı eşiği)
      #endif
      vL = position * vSc;
      #ifdef USE_INSTANCING
        float gc = clamp(min(uYil - aOmur.x, aOmur.y - uYil) / uPay, 0.0, 1.0); gc = gc * gc * (3.0 - 2.0 * gc); transformed.xz *= 0.72 + 0.28 * gc; transformed.y -= (1.0 - gc) * 1.34;      // ev o yıl topraktan yükselir, bitiş yılında iner
      #endif`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; varying vec3 vSc; varying float vRn; varying vec2 vGz;');
    renkten(sh, `{ float px = length(fwidth(vRc)), rn = (floor(vRn * 4096.0) + 0.5) / 4096.0; vec3 vNo = normalize(cross(dFdx(vL), dFdy(vL)));   // ev geometrisinde normal yok: yüz yönü yerel konumun türevinden
      if (vNo.y > 0.15) { float f1 = 1.0 - smoothstep(0.03, 0.22, px), f2 = 1.0 - smoothstep(0.12, 1.0, px), f3 = 1.0 - smoothstep(0.5, 3.2, px), sirt = abs(fract(vL.x / 0.46) - 0.5) * 2.0, s = abs(vL.z) * 1.1, sira = fract(s / 0.42), kaba = abs(fract(vL.x / 1.38 + rn) - 0.5) * 2.0;
        ${o.duz ? 'diffuseColor.rgb *= 0.9 + 0.2 * en(vWp.xz * 0.8);' : `if (f1 > 0.0) diffuseColor.rgb *= mix(1.0, (0.74 + 0.38 * (1.0 - sirt * sirt)) * (0.86 + 0.16 * smoothstep(0.0, 0.25, sira)) * (0.9 + 0.2 * eh(floor(vec2(vL.x / 0.46, s / 0.42)) + rn * 91.0)), f1);
        if (f2 > 0.0) diffuseColor.rgb *= mix(1.0, (0.87 + 0.2 * (1.0 - kaba * kaba)) * (0.8 + 0.36 * en(vec2(vL.x * 1.7, s * 0.22) + rn * 57.0)), f2 * (1.0 - f1 * 0.7));
        if (f3 > 0.0) diffuseColor.rgb *= mix(1.0, 0.8 + 0.38 * en(vec2(vL.x * 0.33, s * 0.5) + rn * 19.0), f3);
        { float r2 = fract(rn * 9.7), ac = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));                               // kimi çatı solmuş, kimi yeni
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(ac) * vec3(1.16, 0.98, 0.8), 0.26 * r2 * r2); }`}
        diffuseColor.rgb *= mix(vec3(0.94, 0.94, 0.94), vec3(1.18, 1.06, 0.92), fract(rn * 5.3)); }
      else if (abs(vNo.y) < 0.3) { bool uzun = abs(vNo.z) > 0.5; float al = uzun ? vL.x : vL.z, len = uzun ? vSc.x : vSc.z, yb = vL.y, ye = vSc.y - vL.y, f = 1.0 - smoothstep(0.06, 0.55, px);
        float fo = 1.0 - smoothstep(0.4, 2.4, px);
        diffuseColor.rgb *= (fo > 0.0 ? mix(1.0, 0.84 + 0.3 * ef(vec2(al * 0.5 + rn * 31.0, yb * 0.8)), fo) : 1.0) * mix(vec3(1.08, 1.01, 0.9), vec3(1.0, 0.98, 0.95), fract(rn * 3.7));   // sıva lekeleri, evden eve ton farkı
        diffuseColor.rgb *= 1.0 - 0.2 * (1.0 - smoothstep(0.0, 1.6, yb - 0.7)) * fo;                                  // dipte kirlenme
        if (uzun) diffuseColor.rgb *= 1.0 - 0.3 * (1.0 - smoothstep(0.05, 0.6, ye)) * fo;                              // saçak gölgesi
        float n = max(1.0, floor(len / ${o.ara.toFixed(2)})), g = (al / len + 0.5) * n, fx = abs(fract(g) - 0.5) * len / n, yuz = uzun ? (vNo.z > 0.0 ? 4.0 : 2.0) : (vNo.x > 0.0 ? 5.0 : 1.0);
        float var1 = step(${o.sik.toFixed(2)}, eh(vec2(floor(g) + rn * 37.0, yuz)));
        float w = step(fx, ${(o.pw / 2).toFixed(2)}) * step(abs(ye - ${o.py.toFixed(2)}), ${(o.ph / 2).toFixed(2)}) * var1 * step(${(o.py + 1.6).toFixed(2)}, vSc.y - 0.7);
        ${o.kat2 ? `w = max(w, step(fx, ${(o.pw / 2).toFixed(2)}) * step(abs(ye - ${(o.py + 2.9).toFixed(2)}), ${(o.ph / 2).toFixed(2)}) * step(${(o.sik + 0.2).toFixed(2)}, eh(vec2(floor(g) + rn * 53.0, yuz + 9.0))) * step(${(o.py + 4.6).toFixed(2)}, vSc.y - 0.7));` : ''}
        float kd = uzun && (vNo.z * (rn - 0.5) > 0.0) ? 1.0 : 0.0, kx = (fract(rn * 7.3) - 0.5) * max(0.0, len - 3.2);
        float es = max(0.0, vNo.z > 0.0 ? vGz.x : vGz.y); w *= 1.0 - kd * step(abs(al - kx), 1.25) * step(yb, es + 2.8); w *= step(es + 0.5, yb);
        float kapi = kd * step(abs(al - kx), 0.62) * step(yb, es + 2.1) * step(es - 0.6, yb);
        float cerceve = kd * step(abs(al - kx), 0.8) * step(yb, es + 2.27) * (1.0 - kapi);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.12, cerceve * f * 0.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${o.delik}), max(w * 0.9, kapi * 0.82) * f); } }`); });

  // ---- kent içi zemin (sokak.js): aYol = (boyuna m, enine m, yarım genişlik / tohum, tür) ----
  const zemin = (m, omur = false) => yama(m, 'zemin' + (omur ? 'o' : ''), (sh) => { dunya(sh);
    if (omur) { Object.assign(sh.uniforms, { uYil: U.yil, uPay: U.pay }); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aOmur; varying vec2 vOm;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOm = aOmur;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vOm; uniform float uYil; uniform float uPay;'); renkten(sh, `{ float gc = clamp(min(uYil - vOm.x, vOm.y - uYil) / uPay, 0.0, 1.0); if (gc < 0.999 && en(vWp.xz * 0.9) * 0.7 + 0.3 * eh(floor(vWp.xz * 2.0)) > gc) discard; }`); }
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aYol; varying vec4 vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY = aYol;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vY;');
    renkten(sh, `{ float px = length(fwidth(vWp.xz)), f = 1.0 - smoothstep(0.05, 0.42, px), f2 = 1.0 - smoothstep(0.3, 1.8, px), t = floor(vY.w + 0.5), kenar = vY.z - abs(vY.y); vec2 q = vY.xy;
      float leke = en(vWp.xz * 0.35) * 0.55 + en(vWp.xz * 1.3 + 4.0) * 0.45; if (px < 0.03) leke += (en(vWp.xz * 9.0) - 0.5) * 0.5 * (1.0 - px / 0.03);
      if (t < 0.5) { vec2 lv = levha(vec2(q.y, q.x), 0.95, 1.25); diffuseColor.rgb *= mix(1.0, (1.0 - lv.x * 0.42) * (0.84 + 0.28 * lv.y), f) * (0.9 + 0.18 * leke);                       // taş döşeli sokak
        diffuseColor.rgb *= 1.0 - 0.1 * f2 * (1.0 - smoothstep(0.08, 0.28, abs(abs(q.y) - 0.72)));                                                                                           // tekerlek izi
        diffuseColor.rgb *= mix(1.0, kenar < 0.26 ? 1.1 : 1.0 - 0.38 * (1.0 - smoothstep(0.26, 0.5, kenar)), f2); }                                                                          // kenar taşı ve oluk
      else if (t < 1.5) { vec2 lv = levha(vec2(q.y + 30.0 + 0.05 * en(q * 3.0), q.x + 0.05 * en(q * 3.0 + 7.0)), 0.21, 0.26); diffuseColor.rgb *= mix(0.95, (1.0 - lv.x * 0.5) * (0.74 + 0.42 * lv.y), f) * (0.88 + 0.22 * leke); if (kenar < 0.5 * en(vWp.xz * 0.9) * f2) discard; }                                                                            // arnavut kaldırımı
      else if (t < 2.5) { if (kenar < (0.15 + 0.75 * en(vWp.xz * 0.55)) * f2) discard; diffuseColor.rgb *= (0.84 + 0.3 * leke) * cakil(vWp.xz, px); diffuseColor.rgb *= 1.0 - 0.16 * f2 * (1.0 - smoothstep(0.1, 0.4, abs(abs(q.y) - 0.7))); }      // toprak yol
      else if (t < 3.5) { float s = fract(q.x / 0.46); diffuseColor.rgb *= mix(0.92, 0.62 + 0.46 * smoothstep(0.0, 0.3, s), f) * (0.88 + 0.22 * leke); float s2 = fract(q.x / 2.76); diffuseColor.rgb *= mix(1.0, 0.82 + 0.24 * smoothstep(0.0, 0.25, s2), f2 * (1.0 - f)); diffuseColor.rgb *= kenar < 0.3 ? 1.08 : 1.0; }                                                              // basamaklı yamaç sokağı
      else if (t < 4.5) { vec2 lv = levha(q + vY.z * 40.0, 0.6, 0.62); diffuseColor.rgb *= mix(1.0, (1.0 - lv.x * 0.3) * (0.88 + 0.22 * lv.y), f) * (0.9 + 0.16 * leke); if (vY.z > 0.55) { vec2 h = abs(q) - vec2(1.5, 1.0); float d = max(h.x, h.y); diffuseColor.rgb = d < 0.0 ? vec3(0.05, 0.2, 0.26) : d < 0.28 ? diffuseColor.rgb * 1.16 : diffuseColor.rgb; } }                    // döşemeli avlu, kiminde havuz
      else if (t < 5.5) { float s = en(vWp.xz * 1.1); diffuseColor.rgb = mix(diffuseColor.rgb * (0.72 + 0.5 * s), vec3(0.34, 0.22, 0.11), 0.5 * smoothstep(0.55, 0.75, en(vWp.xz * 0.45 + 8.0))); }                                                                                      // bahçe
      else if (t < 6.5) { diffuseColor.rgb *= 0.9 + 0.16 * leke; float c = vY.z > 4.4 ? step(abs(q.y), 0.09) * step(0.45, fract(q.x / 9.0)) + step(abs(kenar - 0.45), 0.07) : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8), c * f2 * 0.85); }                                             // asfalt
      else if (t < 7.5) { vec2 lv = levha(vec2(vWp.x * 0.966 + vWp.z * 0.259, -vWp.x * 0.259 + vWp.z * 0.966), 1.1, 1.7); diffuseColor.rgb *= mix(1.0, (1.0 - lv.x * 0.36) * (0.86 + 0.24 * lv.y), f) * (0.92 + 0.14 * leke); }                                                                 // meydan
      else if (t > 8.5) { float s = mod(q.y + 2.5, 16.0), bay = step(s, 10.0), ln = max(step(abs(fract(q.x / 2.6) - 0.5) * 2.6, 0.06) * bay, step(abs(s - 5.0), 0.06)); diffuseColor.rgb = mix(diffuseColor.rgb * (0.88 + 0.18 * leke), vec3(0.72), ln * f2 * 0.8); }      // otopark çizgileri
      else { vec2 lv = levha(vec2(q.y + 40.0, q.x), 1.25, 1.9); diffuseColor.rgb *= mix(1.0, (1.0 - lv.x * 0.4) * (0.85 + 0.25 * lv.y), f) * (0.92 + 0.14 * leke);                             // ana cadde: enine sıralı büyük levhalar
        diffuseColor.rgb *= 1.0 - 0.12 * f2 * (1.0 - smoothstep(0.08, 0.3, abs(abs(q.y) - 0.75))); diffuseColor.rgb *= mix(1.0, kenar < 0.3 ? 1.08 : 1.0 - 0.42 * (1.0 - smoothstep(0.3, 0.55, kenar)), f2); } }`); });

  // ---- zaman geçişi ----
  // tek tek büyüyüp küçülen örnekler (ağaç, mezar): aG = (başlama saati, 1 büyür / 0 küçülür)
  const buyu = (m) => yama(m, 'buyu', (sh) => { sh.uniforms.uSaat = U.saat; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aG; uniform float uSaat;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float g = smoothstep(0.0, 1.0, (uSaat - aG.x) / 0.65); transformed *= max(0.001, aG.y > 0.5 ? g : 1.0 - g); }'); });
  const gizle = (m) => yama(m, 'gizle', (sh) => { sh.uniforms.uYakin = U.yakin; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uYakin;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n{ vec2 dy = instanceMatrix[3].xz - uYakin.xy; if (dot(dy, dy) < uYakin.z * uYakin.z) transformed *= 0.0; }\n#endif'); });
  // bugünün evleri: aEv = (yapım yılı, yükseklik)
  const yukselen = (m) => yama(m, 'yukselen', (sh) => { Object.assign(sh.uniforms, { uYil: U.yil, uPay: U.pay }); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aEv; uniform float uYil; uniform float uPay;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float g = clamp((uYil - aEv.x) / uPay, 0.0, 1.0); transformed.y -= (1.0 - g * g * (3.0 - 2.0 * g)) * aEv.y; }'); });
  // anıt: yapılırken alttan yukarı örülür, yıkılırken üstten aşağı dökülür. uKip: 0 tam, 1 yeni / yapılıyor, 2 eski / yapılıyor, 3 yeni / yıkılıyor, 4 eski / yıkılıyor; aT: o noktanın zemini
  const anit = (m) => { const u = (m.userData.u = { uF: { value: 1 }, uKip: { value: 0 }, uH: { value: 10 } }); const tasI = (q) => yama(q, 'tasI', (sh) => { dunya(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aIs; varying float vIs;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIs = aIs;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vIs;'); renkten(sh, TAS(false, true)); });
    return yama(tasI(m), 'gecis', (sh) => { Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aT; varying float vT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvT = aT;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vT; uniform float uF; uniform float uKip; uniform float uH;');
    renkten(sh, `if (uKip > 0.5) { float hq = clamp((vWp.y - vT - 1.6) / uH, 0.0, 1.0), q = hq * 0.84 + 0.16 * smoothstep(0.0, 0.12, hq) * (0.6 * en(vWp.xz * 0.16 + vWp.y * 0.11) + 0.4 * en(vWp.xz * 0.9 + vWp.y * 0.7)), e = uF * 1.04 - 0.02, k = uKip < 2.5 ? e - q : q - (1.0 - e); bool yeni = uKip < 1.5 || (uKip > 2.5 && uKip < 3.5);
      if (yeni ? k < 0.0 : k >= 0.0) discard; diffuseColor.rgb = mix(diffuseColor.rgb, uKip < 2.5 ? vec3(0.60, 0.48, 0.32) : vec3(0.62, 0.54, 0.42), (uKip < 2.5 ? 0.36 * (1.0 - smoothstep(0.35, 0.7, abs(normalize(cross(dFdx(vWp), dFdy(vWp))).y))) : 0.55) * (1.0 - smoothstep(0.0, 0.05, abs(k)))); }`); }); };

  // ---- ağaçlar: taç aşağıya doğru koyulaşır, yapraklarda hafif benek ----
  const agac = (m) => yama(m, 'agac', (sh) => { dunya(sh);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;');
    renkten(sh, `diffuseColor.rgb *= mix(0.62, 1.12, smoothstep(0.12, 0.95, vH)) * (0.86 + 0.28 * en(vWp.xz * 0.9 + vWp.y * 0.6));`); });

  // ---- gökyüzü: ufukta pus, tepede mavi, güneşin çevresinde aydınlık, yüksekte ince bulut ----
  const gokKur = (scene, camera) => { const ufuk = new THREE.Color('#cfe6f3'), tepe = new THREE.Color('#2b7bd4');
    const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { uUfuk: { value: ufuk }, uTepe: { value: tepe }, uGunes: U.gunes },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 uUfuk; uniform vec3 uTepe; uniform vec3 uGunes; varying vec3 vD;
        float eh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float en(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(eh(i), eh(i + vec2(1.0, 0.0)), f.x), mix(eh(i + vec2(0.0, 1.0)), eh(i + vec2(1.0, 1.0)), f.x), f.y); }
        void main(){ vec3 d = normalize(vD); float y = max(d.y, 0.0); vec3 c = mix(uUfuk, uTepe, pow(y, 0.48));
          float g = max(dot(d, normalize(uGunes)), 0.0); c += vec3(1.0, 0.9, 0.7) * (pow(g, 24.0) * 0.22 + pow(g, 900.0) * 1.6);
          vec2 q = d.xz / (d.y + 0.18) * 1.6; float b = en(q) * 0.55 + en(q * 2.1 + 4.0) * 0.3 + en(q * 4.3 + 9.0) * 0.15; c = mix(c, vec3(1.0), smoothstep(0.56, 0.86, b) * 0.5 * smoothstep(0.03, 0.3, d.y));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` });
    const gok = new THREE.Mesh(new THREE.SphereGeometry(30000, 32, 16), mat); gok.frustumCulled = false; gok.renderOrder = -10; scene.add(gok);
    scene.background = ufuk.clone(); scene.fog = new THREE.Fog(ufuk.clone(), 7000, 34000);
    return { gok, izle: () => gok.position.copy(camera.position) }; };

  return { U, vivid, arazi, su, tas, bina, ev, agac, zemin, gokKur, gizle, buyu, yukselen, anit };
}
