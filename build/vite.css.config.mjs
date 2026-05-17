// Shared Vite config for CSS-only packages (currently just @cmds/css-global).
// Replaces the webpack build at build/basecss.js. Produces:
//   - dist/cmds.css   (bundled CSS — the package's `main`)
//   - dist/index.js   (tiny CJS stub, side-effect entry that imported the scss)
//   - dist/grid.scss  (copy of src/grid.scss — historical export)
//   - dist/src/**.scss (mirror of source scss tree — historical export)
//   - dist/cmds-csslibrary.code-snippets (if present at package root)
//
// Invoke per-package via:
//     vite build --config ../../build/vite.css.config.mjs

import {defineConfig} from 'vite';
import {readFileSync, copyFileSync, existsSync, mkdirSync, promises as fsp, readdirSync, statSync} from 'fs';
import {join, dirname, relative} from 'path';
import postcss from 'postcss';
import postcssScssParser from 'postcss-scss';
import rootPostcssConfig from '../postcss.config.mjs';

const cwd = process.cwd();

// Same custom-postcss .scss handler as build/vite.lib.config.mjs — see that
// file for the full explanation. .scss files here are CSS-with-sigil-vars,
// not real Sass; we run them through the repo's postcss config directly and
// emit a single bundled .css asset (named via the second arg).
const cmdsScssPostcss = (assetFileName) => {
    const cssByFile = new Map();
    return {
        name: 'cmds-scss-postcss',
        enforce: 'pre',
        buildStart() {
            cssByFile.clear();
        },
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
            cssByFile.set(realPath, result.css);
            return 'export default undefined;';
        },
        generateBundle() {
            const combined = [...cssByFile.values()].join('\n');
            if (!combined.trim()) return;
            this.emitFile({
                type: 'asset',
                fileName: assetFileName,
                source: combined,
            });
        },
    };
};

// Walks a directory tree and yields all .scss files under it. Used to mirror
// the package's scss source tree into dist/ — preserves the historical
// `@cmds/css-global/dist/src/imports/...` import paths some consumers use.
function* walkScss(root, base = root) {
    if (!existsSync(root)) return;
    for (const entry of readdirSync(root, {withFileTypes: true})) {
        if (entry.name === 'node_modules' || entry.name === 'dist') continue;
        const full = join(root, entry.name);
        if (entry.isDirectory()) {
            yield* walkScss(full, base);
        } else if (entry.isFile() && entry.name.endsWith('.scss')) {
            yield {full, rel: relative(base, full)};
        }
    }
}

const copyCssAssets = () => ({
    name: 'cmds-copy-css-assets',
    closeBundle() {
        const distDir = join(cwd, 'dist');
        if (!existsSync(distDir)) mkdirSync(distDir, {recursive: true});

        // Mirror every .scss file under cwd into dist/ at the same relative path.
        for (const {full, rel} of walkScss(cwd)) {
            const target = join(distDir, rel);
            mkdirSync(dirname(target), {recursive: true});
            copyFileSync(full, target);
        }

        // src/grid.scss → dist/grid.scss (flattened — historical alias for consumers).
        const grid = join(cwd, 'src/grid.scss');
        if (existsSync(grid)) {
            copyFileSync(grid, join(distDir, 'grid.scss'));
        }

        // Code-snippets file at package root (if present).
        const snippets = join(cwd, 'cmds-csslibrary.code-snippets');
        if (existsSync(snippets)) {
            copyFileSync(snippets, join(distDir, 'cmds-csslibrary.code-snippets'));
        }
    },
});

const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));

// CSS-only packages still externalize react in case the entry pulls it in.
const externalDeps = ['react', 'react-dom', ...Object.keys(pkg.peerDependencies || {})];
const isExternal = (id) =>
    externalDeps.some((p) => id === p || id.startsWith(`${p}/`));

export default defineConfig({
    build: {
        outDir: join(cwd, 'dist'),
        emptyOutDir: false,
        cssCodeSplit: false,
        sourcemap: false,
        minify: 'terser',
        lib: {
            entry: join(cwd, 'src/index.js'),
            formats: ['cjs'],
            fileName: () => 'index.js',
        },
        rollupOptions: {
            external: isExternal,
            output: {exports: 'named'},
        },
    },
    plugins: [cmdsScssPostcss('cmds.css'), copyCssAssets()],
});
