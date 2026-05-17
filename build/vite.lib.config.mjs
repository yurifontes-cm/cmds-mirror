// Shared Vite library-mode config used by every @cmds/* package's
// prepublishOnly step. Replaces the rollup+webpack pair that previously
// produced dist/esm/index.js (ESM), dist/index.js (CJS), dist/component.css
// (extracted styles), and the copied src/ asset files.
//
// Invoke per-package via:
//     vite build --config ../../build/vite.lib.config.mjs
// process.cwd() is the package dir; package.json is read from there.

import {defineConfig} from 'vite';
import {readFileSync, copyFileSync, existsSync, readdirSync, mkdirSync, promises as fsp} from 'fs';
import {join, dirname} from 'path';
import {fileURLToPath} from 'url';
import postcss from 'postcss';
import postcssScssParser from 'postcss-scss';
import {visualizer} from 'rollup-plugin-visualizer';
import rootPostcssConfig from '../postcss.config.mjs';

const cwd = process.cwd();
const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));
const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)));

// Mirrors the hardcoded externals from build/rollup.config.mjs and the
// matching webpack externals block in build/base.js. Anything in this list
// must NOT be bundled — consumers provide their own copy.
const externalDeps = [
    'react',
    'react-dom',
    'prismjs',
    'moment',
    'idb',
    'md5',
    'react-spring',
    'luxon',
    'react-hotkeys',
    'react-focus-lock',
    'react-router',
    'react-router-dom',
    // cmds internal
    '@cmds/datepicker',
    '@cmds/close-button',
    '@cmds/overflow-menu',
    '@cmds/divider',
    '@cmds/lozenge',
    '@cmds/spacing',
    '@cmds/spinner',
    '@cmds/card',
    '@cmds/box',
    '@cmds/choice',
    '@cmds/checkbox',
    '@cmds/radio',
    '@cmds/codeblock',
    '@cmds/button',
    '@cmds/form-hint',
    '@cmds/status-badge',
    '@cmds/icon',
    '@cmds/input',
    '@cmds/select',
    '@cmds/tooltip',
    // solar
    '@solar/react-avatar',
    '@solar/react-button',
    '@solar/react-checkbox',
    '@solar/react-choice-panel',
    '@solar/react-file-input',
    '@solar/react-input',
    '@solar/react-radio',
    '@solar/react-select',
    '@solar/react-slider',
    '@solar/react-textarea',
    '@solar/react-toggle',
    '@solar/react-tooltip',
    '@solar/react-link',
    // cm-utils
    '@cm-utils/dom-focus',
    '@cm-utils/hex-to-rgb',
    '@cm-utils/is-color-dark',
    '@cm-utils/react-click-outside',
    '@cm-utils/react-key-controls',
    '@cm-utils/react-toggle-active',
    ...Object.keys(pkg.peerDependencies || {}),
];

const isExternal = (id) =>
    externalDeps.some((p) => id === p || id.startsWith(`${p}/`));

// The package's .scss files are CSS-with-sigil-variables resolved by
// postcss-advanced-variables — they aren't real SCSS. The old build used
// postcss-loader directly with no sass step. Vite's default CSS pipeline
// would run sass first, but Dart Sass doesn't interpolate $vars inside
// custom property declarations (--foo: $bar) so the var sigils survive
// into postcss and postcss-advanced-variables fails.
//
// This plugin claims .scss imports before vite's CSS plugin: rewrites the
// resolved id with a non-CSS extension so vite's preprocessor leaves it
// alone, runs the repo's postcss config on the raw file, accumulates CSS,
// and emits a single component.css asset at bundle time.
const cmdsScssPostcss = () => {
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
                fileName: 'component.css',
                source: combined,
            });
        },
    };
};

// Replaces the CopyWebpackPlugin step from build/base.js: copies non-source
// files from src/ into dist/. Same ignore set as the old config — .spec.js,
// .ts, .tsx, .jsx, .snap, .DS_Store — and keeps the two named .scss vars
// files (DocumentedVariables.scss, ComponentVariables.scss) that consumers
// reference directly.
const copySrcAssets = () => ({
    name: 'cmds-copy-src-assets',
    closeBundle() {
        const srcDir = join(cwd, 'src');
        const distDir = join(cwd, 'dist');
        if (!existsSync(srcDir)) return;
        if (!existsSync(distDir)) mkdirSync(distDir, {recursive: true});
        const keepScss = new Set([
            'DocumentedVariables.scss',
            'ComponentVariables.scss',
        ]);
        const skipExts = new Set(['.ts', '.tsx', '.jsx', '.snap', '.scss']);
        for (const entry of readdirSync(srcDir, {withFileTypes: true})) {
            if (!entry.isFile()) continue;
            const name = entry.name;
            if (name === '.DS_Store') continue;
            if (name.endsWith('.spec.js')) continue;
            if (keepScss.has(name)) {
                copyFileSync(join(srcDir, name), join(distDir, name));
                continue;
            }
            const ext = name.slice(name.lastIndexOf('.'));
            if (skipExts.has(ext)) continue;
            copyFileSync(join(srcDir, name), join(distDir, name));
        }
    },
});

export default defineConfig({
    build: {
        outDir: join(cwd, 'dist'),
        // tsc runs before vite and emits .d.ts files into dist/ — don't wipe them.
        emptyOutDir: false,
        cssCodeSplit: false,
        sourcemap: false,
        minify: 'terser',
        lib: {
            entry: join(cwd, 'src/index.ts'),
            formats: ['es', 'cjs'],
            fileName: (format) => (format === 'es' ? 'esm/index.js' : 'index.js'),
        },
        rollupOptions: {
            external: isExternal,
            output: {
                exports: 'named',
            },
            plugins: [visualizer({filename: join(cwd, 'dist/stats.html')})],
        },
    },
    plugins: [cmdsScssPostcss(), copySrcAssets()],
});
