import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// Todo queda en un solo archivo: dist/index.html se abre con doble clic.
export default defineConfig({ plugins: [viteSingleFile()], build: { chunkSizeWarningLimit: 4000 } });
