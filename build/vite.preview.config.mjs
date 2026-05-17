// Shared Vite dev-server config for each package's component preview app.
// Replaces the webpack-dev-server config at build/preview.js.
//
// Invoke per-package via:
//     vite --config ../../build/vite.preview.config.mjs
// process.cwd() is the package dir; the dev server serves from <pkg>/preview/.

import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {promises as fsp} from 'fs';
import {join} from 'path';
import postcss from 'postcss';
import postcssScssParser from 'postcss-scss';
import rootPostcssConfig from '../postcss.config.mjs';

const cwd = process.cwd();

// Same plugin as build/vite.lib.config.mjs but for dev: runs the repo's
// postcss config directly on .scss files (bypassing Sass, which doesn't
// interpolate $vars inside CSS custom property declarations). In dev we
// inject the resulting CSS as a style tag instead of emitting an asset.
const cmdsScssPostcss = () => ({
    name: 'cmds-scss-postcss-dev',
    enforce: 'pre',
    async resolveId(source, importer) {
        if (!source.endsWith('.scss')) return null;
        const resolved = await this.resolve(source, importer, {skipSelf: true});
        if (!resolved) return null;
        return `${resolved.id}.cmds-extracted`;
    },
    async load(id) {
        if (!id.endsWith('.scss.cmds-extracted')) return null;
        const realPath = id.replace(/\.cmds-extracted$/, '');
        const raw = await fsp.readFile(realPath, 'utf8');
        const result = await postcss(rootPostcssConfig.plugins).process(raw, {
            parser: postcssScssParser,
            from: realPath,
        });
        for (const msg of result.messages) {
            if (msg.type === 'dependency' && msg.file) {
                this.addWatchFile(msg.file);
            }
        }
        // Inject the compiled CSS into the page via a <style> tag in dev.
        const css = JSON.stringify(result.css);
        return `
const style = document.createElement('style');
style.setAttribute('data-cmds-scss', ${JSON.stringify(realPath)});
style.textContent = ${css};
document.head.appendChild(style);
export default undefined;
`;
    },
});

export default defineConfig({
    root: join(cwd, 'preview'),
    server: {
        port: 5001,
        host: '0.0.0.0',
        open: true,
    },
    // The legacy preview/index.js files contain JSX with a .js extension —
    // webpack+babel handled this implicitly. Tell esbuild to treat them as JSX.
    esbuild: {
        loader: 'jsx',
        include: /\/preview\/.*\.js$/,
        exclude: [],
    },
    optimizeDeps: {
        esbuildOptions: {
            loader: {'.js': 'jsx'},
        },
    },
    plugins: [react(), cmdsScssPostcss()],
});
