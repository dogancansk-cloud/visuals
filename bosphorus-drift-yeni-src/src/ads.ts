// Reklam ve satın alma. Web'de yok; App Store uygulamasında yerel eklentiler (AdMob, StoreKit) üzerinden.
// Test: ?ads=test web'de sahte reklam ve satın alma gösterir.
import { shop } from './shop';

type Plugins = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean; Plugins: Plugins } }).Capacitor;
const native = !!cap?.isNativePlatform?.();
const fake = new URLSearchParams(location.search).get('ads') === 'test';
export const adsAvailable = native || fake;

/** AdMob birim kimlikleri (Doğancan'ın AdMob hesabından). Boşken Google'ın deneme birimleri kullanılır. */
// AdMob: uygulama ca-app-pub-4281493374925051~3742171866 (Info.plist GADApplicationIdentifier)
const UNITS = { rewarded: 'ca-app-pub-4281493374925051/6176763512', gift: 'ca-app-pub-4281493374925051/4233126452', interstitial: 'ca-app-pub-4281493374925051/6535856168' };
/** ?ads=testunit: gerçek uygulamada Google'ın test reklamlarını göster */
const testUnits = new URLSearchParams(location.search).has('testunit');
const TEST = { rewarded: 'ca-app-pub-3940256099942544/1712485313', interstitial: 'ca-app-pub-3940256099942544/4411468910' };
export const PRODUCT_NOADS = 'com.dogancansk.bosphorusdrift.reklamsiz';

let ready: Promise<void> | null = null;
function init() {
  if (!native) return Promise.resolve();
  return (ready ??= (async () => {
    const A = cap!.Plugins.AdMob; if (!A) return;
    try { await A.trackingAuthorizationStatus?.().then((s: { status: string }) => (s.status === 'notDetermined' ? A.requestTrackingAuthorization?.() : null)); } catch { /* izin penceresi yok */ }
    await A.initialize({ initializeForTesting: testUnits });
  })().catch((e) => console.warn('[ads]', e)));
}

function fakeAd(label: string): Promise<boolean> {
  return new Promise((res) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#111;color:#fff;display:grid;place-items:center;font:800 22px system-ui';
    d.textContent = `Deneme reklamı: ${label}`; document.body.appendChild(d);
    setTimeout(() => { d.remove(); res(true); }, 1500);
  });
}

/** ödüllü reklam: izlendiyse true. Reklamsız alındıysa reklamsız hemen true. */
export async function rewarded(kind: 'x2' | 'gift' = 'x2'): Promise<boolean> {
  if (shop.noAds) return true;
  if (fake) return fakeAd('ödüllü');
  if (!native) return false;
  await init();
  const A = cap!.Plugins.AdMob; if (!A) return false;
  try {
    await A.prepareRewardVideoAd({ adId: testUnits ? TEST.rewarded : kind === 'gift' ? UNITS.gift : UNITS.rewarded });
    const r = await A.showRewardVideoAd();
    return !!r;
  } catch (e) { console.warn('[ads]', e); return false; }
}
/** tam ekran ara reklam (Reklamsız'da hiç gösterilmez) */
export async function interstitial() {
  if (shop.noAds) return;
  if (fake) { await fakeAd('ara'); return; }
  if (!native) return;
  await init();
  const A = cap!.Plugins.AdMob; if (!A) return;
  try { await A.prepareInterstitial({ adId: testUnits ? TEST.interstitial : UNITS.interstitial }); await A.showInterstitial(); } catch (e) { console.warn('[ads]', e); }
}

// ---------------------------------------------------------------- satın alma (StoreKit)
/** mağazadaki yerel fiyat (ör. "₺49,99"); bilinmiyorsa varsayılan */
export async function noAdsPrice(): Promise<string> {
  const P = native ? cap!.Plugins.NativePurchases : null;
  if (!P) return '49,99 TL';
  try { const r = await P.getProducts({ productIdentifiers: [PRODUCT_NOADS], productType: 'inapp' }); return r.products?.[0]?.priceString || '49,99 TL'; } catch { return '49,99 TL'; }
}
export async function buyNoAds(): Promise<boolean> {
  if (fake) { await fakeAd('satın alma'); shop.noAds = true; return true; }
  const P = native ? cap!.Plugins.NativePurchases : null; if (!P) return false;
  try { const r = await P.purchaseProduct({ productIdentifier: PRODUCT_NOADS, productType: 'inapp', quantity: 1 }); if (r?.transactionId) { shop.noAds = true; return true; } } catch (e) { console.warn('[iap]', e); }
  return false;
}
export async function restoreNoAds(): Promise<boolean> {
  if (fake) { shop.noAds = true; return true; }
  const P = native ? cap!.Plugins.NativePurchases : null; if (!P) return false;
  try {
    await P.restorePurchases();
    const r = await P.getPurchases?.({ productType: 'inapp' });
    const has = (r?.purchases || []).some((p: { productIdentifier: string }) => p.productIdentifier === PRODUCT_NOADS);
    if (has) shop.noAds = true; return has;
  } catch (e) { console.warn('[iap]', e); return false; }
}
