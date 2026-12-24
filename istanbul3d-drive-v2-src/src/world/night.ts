// Gece ışıkları için ortak değer (0 = gündüz, 1 = gece): anıt aydınlatması, vapur camları, şehir ışıkları bunu okur.
export const nightU = { value: 0 };

import { CustomBlending, OneFactor, SrcAlphaFactor, ZeroFactor, type Color, type Material } from 'three';
/** üstüne ışık ekleyen malzeme (lamba lekesi, far ışığı, parıltı): renge eklenir ama saydamlık kanalına dokunmaz (o kanal ıslak yolun yansıma işaretidir) */
export function lightAdd<T extends Material>(m: T): T { m.blending = CustomBlending; m.blendSrc = SrcAlphaFactor; m.blendDst = OneFactor; m.blendSrcAlpha = ZeroFactor; m.blendDstAlpha = OneFactor; return m; }

const dull: { m: { color: Color }; c: Color; min: number }[] = [];
/** ışık hesabına girmeyen malzeme (dümen suyu, kuşlar, yağmur): gece kendiliğinden parlamasın diye rengi gün ışığıyla birlikte kısılır. min: gecede kalan parlaklık */
export function daylit<T extends { color: Color }>(m: T, min = 0.12): T { dull.push({ m, c: m.color.clone(), min }); return m; }
/** night: 0 gündüz, 1 gece */
export function dimUnlit(night: number) { for (const d of dull) d.m.color.copy(d.c).multiplyScalar(1 - (1 - d.min) * night); }
