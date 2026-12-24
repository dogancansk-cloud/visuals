import { buildCar, CAR_IDS, carStyle } from '../../src/game/cars';
import { moto } from '../../src/game/moto';
import * as H from '../../src/game/heavy';
import { bodyMaterial, paneMaterial } from '../../src/game/carmat';
type Lod = 0 | 1 | 2;
const HV: Record<string, (l: Lod) => H.Rig> = { mini: (l) => H.van('mini', l), dolmus: (l) => H.van('dolmus', l), okul: (l) => H.van('okul', l), kargo: (l) => H.van('kargo', l), amb: (l) => H.van('amb', l), citybus: H.cityBus, articF: H.articFront, articR: H.articRear, midi: H.midiBus, coach: H.coach, opentop: H.openTop, branda: (l) => H.lightTruck('branda', l), kasa: (l) => H.lightTruck('kasa', l), dump: H.dumpTruck, fire: H.fireTruck, garb: H.garbageTruck, kurye: (l) => moto('kurye', l), maxi: (l) => moto('maxi', l), klasik: (l) => moto('klasik', l), sokak: (l) => moto('sokak', l), tur: (l) => moto('tur', l) };
export function lib(q: URLSearchParams) {
  const lod = Number(q.get('lod') ?? 2) as Lod, door = Number(q.get('door') || 0), body = [0, 0, 0, door];
  return { names: [...CAR_IDS, ...Object.keys(HV)], make: (n: string) => { const m = HV[n] ? HV[n](lod) : { ...buildCar(n, lod), dim: carStyle(n).d }, d = m.dim; return { geom: m.body, glass: m.glass, mat: bodyMaterial(d, lod === 2), gmat: paneMaterial(d), body }; } };
}
