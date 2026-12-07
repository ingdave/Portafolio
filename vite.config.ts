import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';

/**
 * Precarga en el HTML las fuentes, que el navegador solo descubriría tarde: las pide el CSS, que a su vez
 * pide el HTML. Sin esto llegan después del primer pintado y el título del hero se mueve al cambiarlas.
 * Solo corre en el build: en desarrollo no hay archivos con hash que precargar.
 */
function preloadFonts(): Plugin {
  let base = '/';
  return {
    name: 'preload-fonts',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml(_html, { bundle }) {
      if (!bundle) return;
      const tags: HtmlTagDescriptor[] = [];
      for (const file of Object.keys(bundle)) {
        if (file.endsWith('.woff2')) {
          tags.push({ tag: 'link', injectTo: 'head', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: base + file, crossorigin: '' } });
        }
      }
      return tags;
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts()],
  build: {
    // Por defecto Vite mete en el JavaScript, como base64, las imágenes de menos de 4 KB (los íconos más
    // pequeños). Eso engorda el único archivo que bloquea el primer pintado: mejor que sigan siendo archivos.
    assetsInlineLimit: 0,
  },
});
