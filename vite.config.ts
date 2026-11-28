import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';

/**
 * Precarga en el HTML lo que se ve en el primer pintado y que el navegador solo
 * descubriría tarde: las fuentes (las pide el CSS, que a su vez pide el HTML) y la
 * foto del hero (la pone React cuando ya ejecutó el JavaScript). Sin esto las
 * fuentes llegan después del primer pintado y el hero se mueve al cambiarlas.
 * Solo corre en el build: en desarrollo no hay archivos con hash que precargar.
 */
function preloadFirstPaintAssets(): Plugin {
  let base = '/';
  return {
    name: 'preload-first-paint-assets',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml(_html, { bundle }) {
      if (!bundle) return;
      const tags: HtmlTagDescriptor[] = [];
      for (const file of Object.keys(bundle)) {
        const href = base + file;
        if (file.endsWith('.woff2')) {
          tags.push({ tag: 'link', injectTo: 'head', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: '' } });
        } else if (/^assets\/profile-.+\.webp$/.test(file)) {
          tags.push({ tag: 'link', injectTo: 'head', attrs: { rel: 'preload', as: 'image', type: 'image/webp', href, fetchpriority: 'high' } });
        }
      }
      return tags;
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFirstPaintAssets()],
});
