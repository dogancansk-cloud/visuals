// İç mekân listesi: kur(kit), bak: açılış kamerası [x, y, z, hedef], y: döşeme, isik: [u, y, v, şiddet, renk], sinir: yürüyüş alanı
import { KAT1, KAT2 } from './ortak.js?v=20261224b';
import { muayedeIc } from './ic_muayede.js?v=20261224b';
import { suferaIc } from './ic_sufera.js?v=20261224b';
import { kristalIc } from './ic_kristal.js?v=20261224b';
import { ataturkIc } from './ic_ataturk.js?v=20261224b';
export { icNesne } from './icort.js?v=20261224b';
const M = (x, y, z) => [4 + x, KAT1 + y, -0.5 + z], S = (x, y, z) => [-117 + x, KAT2 + y, 2 + z], R = (x, y, z) => [-94 + x, KAT1 + y, 2.2 + z], A = (x, y, z) => [110 + x, KAT2 + y, -30 + z];
export const IC = {
  muayede: { kur: muayedeIc, y: KAT1, bak: [...M(-9.5, 1.7, -15.5), ...M(3.2, 11.2, 9)], sinir: [-19, 27, -23.5, 22.5], ort: 0.16, poz: 1.0, yari: [0xfff0dc, 0x7a5a3c, 0.62], isik: [[...M(0, 6.5, 0), 70, 0xffcf96], [...M(0, 21, 0), 95, 0xfff0dc], [...M(0, 6, 17), 26, 0xffd9a8], [...M(0, 6, -17), 26, 0xffd9a8], [...M(16, 6, 0), 30, 0xffc98c], [...M(-16, 6, 0), 30, 0xffc98c]] },
  sufera: { kur: suferaIc, y: KAT2, bak: [...S(0.5, 1.64, -10.9), ...S(-0.1, 3.5, 4)], sinir: [-127, -107, -11, 20], ort: 0.16, poz: 1.0, yari: [0xfff0dc, 0x7a5a3c, 0.62], isik: [[...S(0, 4.6, 0), 34, 0xffdcae], [...S(6.6, 3.2, 0), 9, 0xd6e6ff], [...S(0, 4.4, 8.6), 12, 0xffdcae], [...S(0, 4.4, -8.6), 14, 0xffdcae], [...S(0, 3.4, 15), 9, 0xe6ecff]] },
  kristal: { kur: kristalIc, y: KAT2, bak: [...R(-9.75, 8.84, 0.3), ...R(3, 9.05, 0)], sinir: [-109.5, -78.5, -9, 13.4], ort: 0.16, poz: 1.0, yari: [0xf4f4ff, 0x7a5a3c, 0.8], isik: [[...R(0, 9.4, 0), 34, 0xfff0dc], [...R(0, 16.6, 0), 46, 0xf2f4ff], [...R(13, 10.2, 0), 10, 0xffd9a8], [...R(-13, 10.2, 0), 10, 0xffd9a8], [...R(5, 2.4, 0), 9, 0xffe2bc], [...R(-12, 3.6, 0), 9, 0xffe2bc]] },
  ataturk: { kur: ataturkIc, y: KAT2, bak: [...A(-3.2, 1.64, 2.5), ...A(0.9, 1.75, -1.6)], sinir: [105.5, 114.5, -33.5, -26.5], ort: 0.16, poz: 1.0, yari: [0xfff0dc, 0x7a5a3c, 0.62], isik: [[...A(0, 4.4, 0), 7, 0xffdcae], [...A(3.0, 2.4, 0), 6, 0xdce8ff], [...A(-2.6, 2.8, 1.8), 3, 0xffe4c0]] },
};
