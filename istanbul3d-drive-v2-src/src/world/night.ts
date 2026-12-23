// Gece ışıkları için ortak değer (0 = gündüz, 1 = gece): anıt aydınlatması, vapur camları, şehir ışıkları bunu okur.
export const nightU = { value: 0 };

import { CustomBlending, OneFactor, SrcAlphaFactor, ZeroFactor, type Material } from 'three';
/** üstüne ışık ekleyen malzeme (lamba lekesi, far ışığı, parıltı): renge eklenir ama saydamlık kanalına dokunmaz (o kanal ıslak yolun yansıma işaretidir) */
export function lightAdd<T extends Material>(m: T): T { m.blending = CustomBlending; m.blendSrc = SrcAlphaFactor; m.blendDst = OneFactor; m.blendSrcAlpha = ZeroFactor; m.blendDstAlpha = OneFactor; return m; }
