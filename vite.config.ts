import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'node:path';
import { renderAvoti } from './src/avoti-render';
import { allEntries } from './src/content/avoti';

/**
 * The «Avoti» page is rendered to static HTML from src/content/avoti.ts at
 * build time (and on every request in dev), so it opens without the game and
 * without scripts. Edit the sources there; this only drops them in.
 */
function avoti(): Plugin {
  const updated = new Date().toISOString().slice(0, 10);
  return {
    name: 'avoti',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const file = ctx.filename.replace(/\\/g, '/');
        if (file.endsWith('/par/index.html')) return fillParCounts(html);
        if (!file.endsWith('/avoti/index.html')) return html;
        return html.replace('<!--AVOTI-->', renderAvoti(updated));
      },
    },
  };
}

/**
 * The project page (/par/) shows how many sourced pieces the game has. The
 * numbers come from the same list as /avoti/, so they never go stale.
 */
function fillParCounts(html: string): string {
  const n: Record<string, number> = { own: 0 };
  for (const e of allEntries()) {
    if (e.status === 'own') n.own++;
    else n[e.kind] = (n[e.kind] ?? 0) + 1;
  }
  return html.replace(/<!--PAR:(\w+)-->/g, (_, k: string) => String(n[k] ?? 0));
}

export default defineConfig({
  base: './',
  server: { port: 5173, open: false },
  plugins: [avoti()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        avoti: resolve(__dirname, 'avoti/index.html'),
        par: resolve(__dirname, 'par/index.html'),
        jaungads: resolve(__dirname, 'jaungads/index.html'),
      },
    },
  },
});
