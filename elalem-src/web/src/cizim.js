// ufak cizim yardimcilari (SVG parcasi dondurur)
export const f1=n=>Math.round(n*10)/10;
export const r=(x,y,w,h,f,rx=0,ek='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}"${rx?` rx="${rx}"`:''}${ek}/>`;
export const c=(x,y,q,f,ek='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(q)}" fill="${f}"${ek}/>`;
export const e=(x,y,a,b,f,ek='')=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="${f}"${ek}/>`;
export const p=(d,f,ek='')=>`<path d="${d}" fill="${f}"${ek}/>`;
export const l=(d,s,w=6,ek='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${ek}/>`;
export const g=(ic,t)=>`<g transform="${t}">${ic}</g>`;
export const say=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
