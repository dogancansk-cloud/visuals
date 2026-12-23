// Sarayın dışı: arazi, deniz, gökyüzü ve uzak kıyılar. Arazi Copernicus DEM; saray duvarının içi avlu kotlarının altına indirilir.
import { MZ } from './kit.js?v=20261223b';
import { R, L1 } from './ortak.js?v=20261223b';
import { serit, cit } from './zemin.js?v=20261223b';
const ICI = [[-97, 126], [110, 126.4], [110, -46], [107, -160], [112, -196], [98, -237], [-88, -246], [-126, -12], [-128, 19], [-104, 24]];
const SUR = [[-317, 255], [29, 455], [388, 592], [700, 592], [700, -900], [-450, -900], [-568, -213]];   // Sur-ı Sultânî: içi yeşil, dışı şehir
const icinde = (P, u, v) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > v !== P[j][1] > v && u < ((P[j][0] - P[i][0]) * (v - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }, sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function araziKur(D) {
  const al = (G) => (u, v) => { const x = Math.min(G.nu - 1.001, Math.max(0, (u - G.u0) / G.st)), z = Math.min(G.nv - 1.001, Math.max(0, (v - G.v0) / G.st)), i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j, h = (p, q) => G.h[q * G.nu + p] / G.k; return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; }, yk = al(D.yakin), uz = al(D.uzak), Y = D.yakin, iy = (u, v) => u > Y.u0 && v > Y.v0 && u < Y.u0 + (Y.nu - 1) * Y.st && v < Y.v0 + (Y.nv - 1) * Y.st;
  const yer = (u, v) => { let h = iy(u, v) ? yk(u, v) : uz(u, v); const p = L1 - 0.02 - (3.4 * Math.max(0, v - 128)) / 330, w = sm(-100, -72, u) * (1 - sm(76, 104, u)) * sm(118, 128, v) * (1 - sm(480, 520, v)); return h * (1 - w) + p * w; };
  return { yer, uz, iy, G: D };
}
export function araziCiz(k, A) {                         // yakın arazi: saray içinde alçak
  const Y = A.G.yakin, st = Y.st, h = (u, v) => (icinde(ICI, u, v) ? Math.min(30, A.yer(u, v)) : A.yer(u, v)), K = (y, u, v) => (y < 1.2 ? [MZ.CAKIL, 168, 162, 148] : icinde(SUR, u, v) ? [MZ.CIM, 104, 128, 66] : [MZ.KENT, 150, 130, 110]);
  for (let j = 0; j + 1 < Y.nv; j++) for (let i = 0; i + 1 < Y.nu; i++) { const u = Y.u0 + i * st, v = Y.v0 + j * st, a = [u, h(u, v), v], b = [u + st, h(u + st, v), v], c = [u + st, h(u + st, v + st), v + st], d = [u, h(u, v + st), v + st]; if (Math.max(a[1], b[1], c[1], d[1]) < -3) continue; const M = K((a[1] + c[1]) / 2, u + st / 2, v + st / 2); k.face([a, b, c], M, [0, 1, 0]); k.face([a, c, d], M, [0, 1, 0]); }
}
export function uzakCiz(k, A) { const U = A.G.uzak, st = U.st; for (let j = 0; j + 1 < U.nv; j++) for (let i = 0; i + 1 < U.nu; i++) { const u = U.u0 + i * st, v = U.v0 + j * st, m = 40; if (A.iy(u + m, v + m) && A.iy(u + st - m, v + st - m)) continue; const h = (p, q) => A.uz(p, q) - (A.iy(p, q) ? 6 : 0), a = [u, h(u, v), v], b = [u + st, h(u + st, v), v], c = [u + st, h(u + st, v + st), v + st], d = [u, h(u, v + st), v + st], x = Math.max(a[1], b[1], c[1], d[1]); if (x < -2) continue; const C = icinde(SUR, u + 35, v + 35) ? [MZ.CIM, 104, 128, 66] : [MZ.KENT, 150, 130, 110]; k.face([a, b, c, d], C, [0, 1, 0]); } }
// 1. avlu (Alay Meydanı): Bâb-ı Hümâyun'dan Orta Kapı'ya giden yol, çim adalar
export function alayMeydani(k, A) { const f = (d) => (u, v) => A.yer(u, v) + d; serit(k, [[8.4, 127], [8.4, 160], [4, 230], [10, 320], [29, 449]], 11, f(0.12), R.DOSEME, 5); serit(k, [[52, 131], [8, 141], [-40, 134]], 7, f(0.13), R.DOSEME, 5); serit(k, [[2, 300], [-30, 330], [-48, 330]], 5, f(0.1), R.CAKIL, 5); for (const s of [-7.2, 7.2]) { const P = [[8.4 + s, 146], [8.4 + s, 165], [4 + s, 230], [10 + s, 320], [27 + s, 440]]; for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < 8; j++) { const q = (t) => [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t], a = q(j / 8), b = q((j + 1) / 8); cit(k, [a, b], A.yer(...a), 0.75, 0.8); } }
  for (const u of [-24, 32]) k.at(u, 143, 0, 0, (q) => { const y = A.yer(u, 143); cit(q, [[-9, -5], [9, -5], [9, 8], [-9, 8], [-9, -5]], y, 0.6, 0.6); q.alan([[-8.6, -4.6], [8.6, -4.6], [8.6, 7.6], [-8.6, 7.6]], y + 0.12, R.CIM); }); }
export function gokKur(THREE, sahne, renderer, gunes) {
  const V = 'varying vec3 vD; void main(){ vD=normalize((modelMatrix*vec4(position,0.)).xyz); gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }', F = `varying vec3 vD; uniform vec3 uG; uniform float uE;
    float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+9.7; a*=.5; } return s; }
    void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 c=mix(vec3(.60,.74,.88),vec3(.10,.27,.60),pow(smoothstep(0.,.75,y),.62)); float s=max(dot(d,uG),0.); c+=vec3(1.,.82,.55)*pow(s,14.)*.14+vec3(1.,.95,.85)*smoothstep(.9994,.9998,s)*8.*uE; if(d.y>.015){ vec2 q=d.xz/(d.y+.14)*1.15; float b=smoothstep(.50,.80,fb(q)), g=fb(q*2.+3.); c=mix(c,mix(vec3(.74,.78,.84),vec3(1.02,1.,.97),g+.25*pow(s,3.)),b*.75*smoothstep(.015,.16,d.y)); } if(d.y<0.) c=mix(vec3(.60,.72,.84),vec3(.16,.24,.28),smoothstep(0.,-.25,d.y)); gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`;
  const m = new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: F, side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uG: { value: gunes }, uE: { value: 1 } } }), g = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), m); g.frustumCulled = false; g.renderOrder = -5;
  const s2 = new THREE.Scene(), g2 = g.clone(); m.uniforms.uE.value = 0; s2.add(g2); const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(s2, 0, 0.1, 100); m.uniforms.uE.value = 1; sahne.add(g); sahne.environment = rt.texture; sahne.environmentIntensity = 0.62; pm.dispose(); return g;
}
