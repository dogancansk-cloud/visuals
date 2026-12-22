// Yol yükseklikleri: bütün yol ağı tek bir çizge olarak çözülür (kavşaklarda yollar aynı noktayı paylaşır).
//  1) hedef: yolun altındaki arazi, yol boyunca yumuşatılmış
//  2) çizge üzerinde yumuşatma: kavşakta buluşan yollar ortak yükseklikte, birbirine yumuşak bağlanır
//  3) eğim sınırı (sınıfına göre: otoyol %6 … ara sokak %24): daha dik yerler iki yana yayılır (tepe biraz kazılır, çukur doldurulur)
//  4) köprüler: güverte, bağlandığı yolların arasında düz/eğimli gider; altından geçen yolun en az 5,6 m üstünde, denizin
//     4,5 m (Boğaz Köprüsü'nde 64 m) üstünde kalır. Güverte bu yüzden yükselirse bağlanan yollar rampayla (%8'i geçmeden) çıkar;
//     rampanın altındaki zemin prep.mjs'te yola göre yükselir (dolgu).
// Çıktı: her yol için r.h (5 m noktalarda yükseklik); köprülerde r.fixed (güverte profili, sonradan zemine göre bozulmaz).

const CLEAR = 5.6; // alt geçit yüksekliği (oyundaki köprü algısı 4 m: altındaki araba köprüye çıkmaz)

/** max-plus yayılım: h_i >= h_j - g * d (yükseltme); öncelik kuyruğu ile */
function cone(h, adjStart, adjTo, adjD, slope, mask) {
  const n = h.length, heap = [], push = (v, i) => { heap.push([v, i]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] >= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k; if (l < heap.length && heap[l][0] > heap[m][0]) m = l; if (r < heap.length && heap[r][0] > heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  for (let i = 0; i < n; i++) if (!mask || mask[i]) push(h[i], i);
  let raised = 0;
  while (heap.length) { const [v, i] = pop(); if (v < h[i] - 1e-6) continue;
    for (let e = adjStart[i]; e < adjStart[i + 1]; e++) { const j = adjTo[e], cand = v - Math.min(slope[i], slope[j]) * adjD[e]; if (cand > h[j] + 1e-4) { h[j] = cand; raised++; push(cand, j); } } }
  return raised;
}

export function solveHeights({ R, sampleG, isWater, bosphorus, log }) {
  // ---- düğümler: her yol noktası; kaynak (OSM) köşeleri aynı yerdeyse tek düğüm ----
  const id = [], keyNode = new Map(); let N = 0;
  for (const r of R) { const ids = new Int32Array(r.pts.length).fill(-1); r.on.forEach((pi, q) => { const k = r.ok[q]; let nid = keyNode.get(k); if (nid === undefined) { nid = N++; keyNode.set(k, nid); } ids[pi] = nid; }); for (let i = 0; i < ids.length; i++) if (ids[i] < 0) ids[i] = N++; id.push(ids); }
  const X = new Float32Array(N), Z = new Float32Array(N), T = new Float32Array(N), Tc = new Float32Array(N), BR = new Uint8Array(N), GR = new Uint8Array(N), G = new Float32Array(N).fill(0.3), RAMP = new Float32Array(N).fill(0.12);
  // hedef: yol boyunca yumuşatılmış arazi (σ 10 m), düğümde ortalanır
  const gauss = (r, v, sig) => { const n = v.length, s = [0], out = new Float32Array(n); for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]));
    for (let i = 0; i < n; i++) { let a = 0, b = 0; for (let k = i; k >= 0 && s[i] - s[k] < 3 * sig; k--) { const g = Math.exp(-((s[i] - s[k]) ** 2) / (2 * sig * sig)); a += v[k] * g; b += g; } for (let k = i + 1; k < n && s[k] - s[i] < 3 * sig; k++) { const g = Math.exp(-((s[k] - s[i]) ** 2) / (2 * sig * sig)); a += v[k] * g; b += g; } out[i] = a / b; } return out; };
  const nB = new Uint8Array(N), nUse = new Uint8Array(N);
  R.forEach((r, ri) => { const ids = id[ri], g = r.w.grade ?? 0.2, code = r.w[0], ramp = code <= 1 ? 0.05 : code <= 5 || code === 9 ? 0.08 : 0.12;
    const raw = r.pts.map(([x, z]) => sampleG(x, z)), sm = r.bridge ? raw : gauss(r, raw, 10);
    r.pts.forEach(([x, z], i) => { const n = ids[i]; X[n] = x; Z[n] = z; G[n] = Math.min(G[n], g); RAMP[n] = Math.min(RAMP[n], ramp); nUse[n] = Math.min(255, nUse[n] + 1);
      if (r.bridge) { nB[n] = 1; if (i > 0 && i < r.pts.length - 1) BR[n] = 2; } else GR[n] = 1;
      if (!r.bridge) { T[n] += sm[i]; Tc[n]++; } }); });
  // köprü düğümü (serbest): yalnız köprülere ait, zemin yoluna değmeyen nokta. Yalnız bir köprüye ait yol ucu (çıkmaz, harita kenarı) araziye oturur.
  for (let n = 0; n < N; n++) { if (GR[n]) BR[n] = 0; else if (nB[n]) BR[n] = BR[n] === 2 || nUse[n] >= 2 ? 1 : 0; else BR[n] = 0; }
  for (let n = 0; n < N; n++) if (Tc[n]) T[n] /= Tc[n]; else T[n] = sampleG(X[n], Z[n]);
  // köprü ucu yalnız başka köprüye bağlanıyorsa da serbest değil: hedefi arazi
  // ---- komşuluk (CSR) ----
  const ea = [], eb = [], ed = [];
  R.forEach((r, ri) => { const ids = id[ri]; for (let i = 0; i + 1 < ids.length; i++) { if (ids[i] === ids[i + 1]) continue; ea.push(ids[i]); eb.push(ids[i + 1]); ed.push(Math.hypot(r.pts[i + 1][0] - r.pts[i][0], r.pts[i + 1][1] - r.pts[i][1])); } });
  const deg = new Int32Array(N + 1); for (let e = 0; e < ea.length; e++) { deg[ea[e] + 1]++; deg[eb[e] + 1]++; } for (let i = 0; i < N; i++) deg[i + 1] += deg[i];
  const adjTo = new Int32Array(deg[N]), adjD = new Float32Array(deg[N]), fillp = deg.slice(0, N);
  for (let e = 0; e < ea.length; e++) { adjTo[fillp[ea[e]]] = eb[e]; adjD[fillp[ea[e]]++] = ed[e]; adjTo[fillp[eb[e]]] = ea[e]; adjD[fillp[eb[e]]++] = ed[e]; }

  // ---- 2) çizge üzerinde yumuşatma (köprü içi düğümler hariç) ----
  const h = new Float32Array(N); for (let n = 0; n < N; n++) h[n] = T[n];
  for (let it = 0; it < 30; it++) for (let n = 0; n < N; n++) { if (BR[n]) continue; let s = 0, c = 0; for (let e = deg[n]; e < deg[n + 1]; e++) { const j = adjTo[e]; if (BR[j]) continue; s += h[j]; c++; } if (c) h[n] = 0.55 * h[n] + 0.45 * (s / c) + 0.12 * (T[n] - h[n]); }
  // ---- 3) eğim sınırı: fazla dik kenarlarda iki uç birbirine yaklaştırılır ----
  let steep0 = 0, steep1 = 0; const countSteep = () => { let c = 0; for (let e = 0; e < ea.length; e++) { const a = ea[e], b = eb[e]; if (BR[a] || BR[b]) continue; if (Math.abs(h[a] - h[b]) > Math.min(G[a], G[b]) * ed[e] + 0.05) c++; } return c; };
  steep0 = countSteep();
  for (let it = 0; it < 400; it++) { let ch = 0;
    for (let e = 0; e < ea.length; e++) { const a = ea[e], b = eb[e]; if (BR[a] || BR[b]) continue; const lim = Math.min(G[a], G[b]) * ed[e], dh = h[a] - h[b], ex = Math.abs(dh) - lim; if (ex <= 0.01) continue; const m = ex / 2 * Math.sign(dh); h[a] -= m; h[b] += m; ch++; }
    if (!ch) break; }
  steep1 = countSteep();

  // ---- 4) köprüler ----
  const hPre = h.slice(); // köprü yükseltmesinden önceki yükseklik: rampaların ne kadar dolgu istediğini görmek için
  const bridges = R.map((r, ri) => [r, ri]).filter(([r]) => r.bridge);
  // alt sınır: deniz, arazi, altından geçen yol
  const LB = new Float32Array(N).fill(-1e9);
  const strait = (x, z) => bosphorus && x > 3900 && x < 5300 && z > -3400 && z < -1600;
  for (const [r, ri] of bridges) { const ids = id[ri], n = r.pts.length; let wet = false;
    for (let i = 1; i < n - 1; i++) { const [x, z] = r.pts[i], w = isWater(x, z); if (w) wet = true; LB[ids[i]] = Math.max(LB[ids[i]], w ? (r.w.bosphorus && strait(x, z) ? 64 : 4.5) : sampleG(x, z) + 0.6); }
    r.wet = wet; }
  // Boğaz Köprüsü ana açıklığı: kuleler arasında hafif kemer (orta 2 m yüksek)
  if (bosphorus) { const { A, B, t0, t1 } = bosphorus, L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
    for (const [r, ri] of bridges) { if (!r.w.bosphorus) continue; r.pts.forEach(([x, z], i) => { const t = ((x - A[0]) * ux + (z - A[1]) * uz) / L; if (t > t0 && t < t1) LB[id[ri][i]] = Math.max(LB[id[ri][i]], 64 + 2 * Math.sin(Math.PI * (t - t0) / (t1 - t0))); }); } }
  // altından geçen yollar (kavşak noktası paylaşmayan kesişmeler)
  const SC = 20, SG = new Map(); R.forEach((r, ri) => { for (let i = 0; i + 1 < r.pts.length; i++) { const k = Math.floor((r.pts[i][0] + r.pts[i + 1][0]) / 2 / SC) * 100003 + Math.floor((r.pts[i][1] + r.pts[i + 1][1]) / 2 / SC); (SG.get(k) || SG.set(k, []).get(k)).push(ri, i); } });
  const inter = (a, b, c, d) => { const r1 = b[0] - a[0], r2 = b[1] - a[1], s1 = d[0] - c[0], s2 = d[1] - c[1], den = r1 * s2 - r2 * s1; if (Math.abs(den) < 1e-9) return null; const t = ((c[0] - a[0]) * s2 - (c[1] - a[1]) * s1) / den, u = ((c[0] - a[0]) * r2 - (c[1] - a[1]) * r1) / den; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [t, u] : null; };
  const crossings = []; // [köprü yolu, nokta, alttaki yol, nokta, u]
  for (const [r, ri] of bridges) { const lv = r.w.level ?? 1; for (let i = 0; i + 1 < r.pts.length; i++) { const a = r.pts[i], b = r.pts[i + 1], seen = new Set();
      for (let da = -1; da <= 1; da++) for (let db = -1; db <= 1; db++) { const l = SG.get((Math.floor((a[0] + b[0]) / 2 / SC) + da) * 100003 + Math.floor((a[1] + b[1]) / 2 / SC) + db); if (!l) continue;
        for (let q = 0; q < l.length; q += 2) { const oj = l[q], k = l[q + 1]; if (oj === ri) continue; const o = R[oj]; if (o.bridge && (o.w.level ?? 1) >= lv) continue; const key = oj * 100000 + k; if (seen.has(key)) continue; seen.add(key);
          const X2 = inter(a, b, o.pts[k], o.pts[k + 1]); if (!X2) continue;
          // ortak düğüm varsa kavşaktır (geçit değil)
          const ids = id[ri], oids = id[oj], near = new Set([ids[i], ids[i + 1]]); if (near.has(oids[k]) || near.has(oids[k + 1])) continue;
          // köprünün ucundaki kesişme (rampa ayağı) sayılmaz
          if ((i === 0 && X2[0] < 0.2) || (i + 1 === r.pts.length - 1 && X2[0] > 0.8)) continue;
          crossings.push([ri, i, X2[0], oj, k, X2[1]]); } } } }
  const lower = (oj, k, u) => { const o = id[oj]; return h[o[k]] * (1 - u) + h[o[k + 1]] * u; };
  // köprü öbekleri: serbest düğümlerin bağlı parçaları ve onlara değen dayanak (zemin) düğümleri
  const comp = new Int32Array(N).fill(-1), comps = [];
  for (let n = 0; n < N; n++) { if (BR[n] !== 1 || comp[n] >= 0) continue; const c = { nodes: [], anchors: new Set() }; comps.push(c); comp[n] = comps.length - 1; const st = [n];
    while (st.length) { const v = st.pop(); c.nodes.push(v); for (let e = deg[v]; e < deg[v + 1]; e++) { const j = adjTo[e]; if (BR[j] === 1) { if (comp[j] < 0) { comp[j] = comp[n]; st.push(j); } } else c.anchors.add(j); } } }
  // dayanaklardan uzaklık (öbek içinde) ile ağırlıklı ara değer: iki dayanaklı düz köprüde doğrusal
  const dist = new Map();
  for (const c of comps) { c.d = []; for (const a of c.anchors) { const d = new Map([[a, 0]]), q = [[0, a]];
      while (q.length) { q.sort((p, r) => r[0] - p[0]); const [dv, v] = q.pop(); if (dv > (d.get(v) ?? 1e18)) continue; for (let e = deg[v]; e < deg[v + 1]; e++) { const j = adjTo[e]; if (BR[j] !== 1) continue; const nd = dv + adjD[e]; if (nd < (d.get(j) ?? 1e18)) { d.set(j, nd); q.push([nd, j]); } } }
      c.d.push([a, d]); } }
  void dist;
  const interp = () => { for (const c of comps) { if (!c.d.length) { for (const v of c.nodes) h[v] = Math.max(LB[v], sampleG(X[v], Z[v]) + 4); continue; }
      for (const v of c.nodes) { let s = 0, w = 0; for (const [a, d] of c.d) { const dv = d.get(v); if (dv === undefined) continue; const ww = 1 / Math.max(1, dv); s += h[a] * ww; w += ww; } h[v] = w ? s / w : h[v]; } } };
  const slope = new Float32Array(N); for (let n = 0; n < N; n++) slope[n] = BR[n] === 1 ? 0.05 : RAMP[n];
  for (const [r, ri] of bridges) if (r.w[0] === 1 && !r.w.elevated) for (const n of id[ri]) slope[n] = Math.min(slope[n], 0.04);
  for (const [r, ri] of bridges) if (r.w.elevated) for (const n of id[ri]) slope[n] = RAMP[n]; // güverteye çevrilen rampa: rampa eğimiyle
  const E = new Float32Array(N); let rampRaised = 0;
  for (let it = 0; it < 4; it++) {
    interp();
    for (const [ri, i, t, oj, k, u] of crossings) { const y = lower(oj, k, u) + CLEAR + (R[oj].bridge ? 1.2 : 0), ids = id[ri]; for (const q of [i, i + 1]) if (BR[ids[q]] === 1) LB[ids[q]] = Math.max(LB[ids[q]], y); }
    E.fill(0); let any = false; for (let n = 0; n < N; n++) if (BR[n] === 1 && LB[n] > h[n] + 0.01) { E[n] = LB[n] - h[n]; any = true; }
    if (!any) break;
    rampRaised += cone(E, deg, adjTo, adjD, slope, null);
    for (let n = 0; n < N; n++) h[n] += E[n];
  }
  // güverte: hafif yumuşatma (alt sınırın altına inmez, dayanaklar sabit)
  for (let it = 0; it < 12; it++) for (const c of comps) for (const v of c.nodes) { let s = 0, k = 0; for (let e = deg[v]; e < deg[v + 1]; e++) { s += h[adjTo[e]]; k++; } if (k) h[v] = Math.max(LB[v], 0.5 * h[v] + 0.5 * s / k); }
  // yükselen zemin yolları (rampa/dolgu) sayısı
  let raisedNodes = 0, raisedMax = 0; for (let n = 0; n < N; n++) if (GR[n] && BR[n] !== 1 && h[n] > T[n] + 0.8) { raisedNodes++; raisedMax = Math.max(raisedMax, h[n] - T[n]); }
  // ---- çıktı ----
  R.forEach((r, ri) => { r.h = Array.from(id[ri], (n) => h[n]); if (r.bridge) r.fixed = r.h.slice(); else r.raise = Array.from(id[ri], (n) => h[n] - hPre[n]); r.nid = id[ri]; });
  log(`yol yükseklikleri: ${N} düğüm; eğim sınırını aşan kenar ${steep0} → ${steep1}; köprü ${bridges.length} (altından yol geçen kesişme ${crossings.length}); rampa/dolgu ${raisedNodes} nokta (en çok ${raisedMax.toFixed(1)} m), köprü öbeği ${comps.length}`);
  return { crossings: crossings.length, steep0, steep1 };
}
