import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'emit-singlefile-worldstate',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) return;

          let singleHtml = fs.readFileSync(indexPath, 'utf8');
          const cssRegex = /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
          for (const m of singleHtml.matchAll(cssRegex)) {
            const relPath = m[1].replace(/^\//, '');
            const cssPath = path.join(distDir, relPath);
            if (fs.existsSync(cssPath)) {
              const css = fs.readFileSync(cssPath, 'utf8').replace(/<\/style>/gi, '<\\/style>');
              singleHtml = singleHtml.replace(m[0], () => `<style>\n${css}\n</style>`);
            }
          }

          const jsRegex = /<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g;
          let inlinedScripts = '';
          for (const m of singleHtml.matchAll(jsRegex)) {
            const relPath = m[1].replace(/^\//, '');
            const jsPath = path.join(distDir, relPath);
            if (fs.existsSync(jsPath)) {
              const js = fs.readFileSync(jsPath, 'utf8').replace(/<\/script>/gi, '<\\/script>');
              singleHtml = singleHtml.replace(m[0], '');
              inlinedScripts += `\n<script type="module">\n${js}\n</script>`;
            }
          }
          if (inlinedScripts) {
            singleHtml = singleHtml.replace('</body>', () => `${inlinedScripts}\n</body>`);
          }

          fs.writeFileSync(path.join(distDir, 'worldstate.html'), singleHtml, 'utf8');
          fs.writeFileSync(path.resolve(__dirname, 'worldstate.html'), singleHtml, 'utf8');
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
