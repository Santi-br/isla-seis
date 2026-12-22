import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// Dos formas de armar la web:
// - npm run build: archivos separados para internet (dist/). Cada juego baja solo lo suyo.
// - npm run solo: todo en un archivo (dist-solo/index.html), para abrir con doble clic.
export default defineConfig(({ mode }) => (mode === 'solo'
  ? { plugins: [viteSingleFile()], build: { outDir: 'dist-solo', chunkSizeWarningLimit: 9000 } }
  : { base: './', build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 1200 } }));
