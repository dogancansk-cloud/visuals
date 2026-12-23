import { defineConfig } from 'vite';
// deneme sürümü: ayrı klasöre çıkar, harita verisini yayındaki oyunun klasöründen okur (VITE_DATA)
export default defineConfig({
  base: './',
  publicDir: false,
  build: { outDir: '../bosphorus-drift-yeni', emptyOutDir: false, sourcemap: false, chunkSizeWarningLimit: 1400, target: 'es2022', assetsInlineLimit: 0 },
});
