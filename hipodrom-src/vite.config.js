import { defineConfig } from 'vite';
// Kaynak: hipodrom-src/ · Yayın klasörü: ../hipodrom/ (elle düzenlenmez)
export default defineConfig({
  base: './',
  server: { host: '127.0.0.1' },
  build: { outDir: '../hipodrom', emptyOutDir: true, target: 'es2022', chunkSizeWarningLimit: 2500 },
});
