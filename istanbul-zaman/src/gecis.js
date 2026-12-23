// Zaman geçişi: yıl çubuğu oynarken yapıların bir anda belirip kaybolması yerine yerden yükselmesi, çökmesi, yanması.
// 1) Olay dokusu: MÖ 6501 – MS 2027 arası her yıl için "o yılın olayı ne kadar gerçekleşti" (0…1). Çubuk bir yılı geçince o yılın değeri yaklaşık bir saniyede 0'dan 1'e
//    (geri gidince 1'den 0'a) yürür; evler ve küçük yapılar gölgelendiricide bu değere bakar. Çubuk durup her şey yerine oturunca doku kullanılmaz (uDur = 1), durum tam yıla göredir.
// 2) Toz ve duman: yıkılan yapının dibinden toz, yanan mahalleden alev ve duman çıkar; hareket bitince söner. Kamera hiç oynatılmaz.
export function gecisKur({ THREE, scene, PHONE }) {
  const Y0 = -6501, N = 8529, TW = 128, TH = 67, SURE = 1.15;
  const P = new Float32Array(TW * TH), tex = new THREE.DataTexture(P, TW, TH, THREE.RedFormat, THREE.FloatType); tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const ZU = { uP: { value: tex }, uYil: { value: 0 }, uDur: { value: 1 } };
  const sinir = (yil) => Math.min(N - 2, Math.max(0, Math.floor(yil + 1e-6) - Y0));            // bu dizine kadarki yıllar gerçekleşti
  let oturdu = true, son = 0;
  const oturt = (yil) => { const s = sinir(yil); P.fill(0); P.fill(1, 0, s + 1); tex.needsUpdate = true; ZU.uYil.value = yil; ZU.uDur.value = 1; oturdu = true; son = s; };
  // dt sn ilerlet; hâlâ hareket varsa true
  const adim = (yil, dt, hareket) => { const s = sinir(yil), d = dt / SURE; let var_ = false; ZU.uYil.value = yil;
    if (oturdu && s === son && !hareket) return false; son = s; oturdu = false;
    for (let i = 0; i <= s; i++) if (P[i] < 1) { P[i] = Math.min(1, P[i] + d); if (P[i] < 1) var_ = true; } for (let i = s + 1; i < N; i++) if (P[i] > 0) { P[i] = Math.max(0, P[i] - d); if (P[i] > 0) var_ = true; }
    tex.needsUpdate = true; ZU.uDur.value = 0; if (!var_ && !hareket) { ZU.uDur.value = 1; oturdu = true; } return true; };
  const oran = (y) => P[Math.min(N - 1, Math.max(0, Math.round(y) - Y0))];

  // ---- toz ve duman parçacıkları (halka tampon) ----
  const KAP = PHONE ? 900 : 2200, pos = new Float32Array(KAP * 3), bil = new Float32Array(KAP * 4), g = new THREE.BufferGeometry(); bil.fill(-1e4);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aB', new THREE.BufferAttribute(bil, 4).setUsage(THREE.DynamicDrawUsage)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const PU = { uT: { value: 0 }, uOlc: { value: 1000 } };                                      // aB: doğum anı, ömür (sn), boy (m), tür (0 toz, 1 duman, 2 alev)
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: PU,
    vertexShader: `attribute vec4 aB; uniform float uT; uniform float uOlc; varying vec4 vC; varying float vR;
      void main(){ float a = (uT - aB.x) / aB.y; if (a <= 0.0 || a >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
        float r = fract(sin(dot(position.xz, vec2(12.9898, 78.233))) * 43758.5453); vec3 p = position; float cik = 1.0 - (1.0 - a) * (1.0 - a), boy = aB.z;
        if (aB.w < 0.5) { p.y += boy * (0.15 + 0.55 * cik); p.xz += (vec2(r, fract(r * 7.7)) - 0.5) * boy * 1.6 * cik; boy *= 0.45 + 0.9 * cik; vC = vec4(vec3(0.80, 0.72, 0.60), 0.5 * smoothstep(0.0, 0.12, a) * (1.0 - a)); }
        else if (aB.w < 1.5) { p.y += boy * (0.3 + 2.6 * cik); p.xz += vec2(0.9, -0.45) * boy * 1.5 * a * a + (vec2(r, fract(r * 7.7)) - 0.5) * boy * 0.8 * a; boy *= 0.5 + 1.5 * cik; vC = vec4(mix(vec3(0.16, 0.13, 0.12), vec3(0.52, 0.50, 0.49), a), 0.5 * smoothstep(0.0, 0.15, a) * pow(1.0 - a, 1.3)); }
        else { p.y += boy * (0.2 + 0.7 * a); boy *= 0.9 - 0.5 * a; vC = vec4(mix(vec3(1.0, 0.72, 0.22), vec3(0.95, 0.22, 0.04), a), 0.85 * smoothstep(0.0, 0.15, a) * (1.0 - a)); }
        vR = r; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(boy * uOlc / -mv.z, 1.0, 420.0); }`,
    fragmentShader: `varying vec4 vC; varying float vR;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
      void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = length(q) + (n(q * 2.2 + vR * 40.0) - 0.5) * 0.7, a = vC.a * (1.0 - smoothstep(0.25, 0.95, d)); if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb * (0.82 + 0.3 * n(q * 3.0 + vR * 17.0)), a);
        #include <colorspace_fragment>
      }` });
  const nokta = new THREE.Points(g, mat); nokta.frustumCulled = false; nokta.renderOrder = 6; nokta.visible = false; scene.add(nokta); let bas = 0, bitis = -1;
  const sac = (x, y, z, boy, tur, omur, gecik = 0) => { const i = bas; bas = (bas + 1) % KAP; pos[3 * i] = x; pos[3 * i + 1] = y; pos[3 * i + 2] = z; bil[4 * i] = PU.uT.value + gecik; bil[4 * i + 1] = omur; bil[4 * i + 2] = boy; bil[4 * i + 3] = tur; bitis = Math.max(bitis, PU.uT.value + gecik + omur); g.attributes.position.needsUpdate = true; g.attributes.aB.needsUpdate = true; nokta.visible = true; };
  const parcacikAdim = (dt, olcek) => { if (!nokta.visible) return false; PU.uT.value += dt; PU.uOlc.value = olcek; if (PU.uT.value > bitis) { nokta.visible = false; return false; } return true; };
  const sil = () => { bil.fill(-1e4); g.attributes.aB.needsUpdate = true; bitis = -1; nokta.visible = false; };
  return { ZU, oturt, adim, oran, sac, parcacikAdim, sil, nokta, get oturdu() { return oturdu; } };
}
