const {nodeResolve} = require('@rollup/plugin-node-resolve');
const commonjs = require('@rollup/plugin-commonjs');
const {terser} = require('rollup-plugin-terser');
const babel = require('rollup-plugin-babel');
const {visualizer} = require('rollup-plugin-visualizer');
const ignoreImport = require('rollup-plugin-ignore-import');
const path = require('path');
const cwd = process.cwd();

const pkg = require(path.join(process.cwd(), 'package.json'));

const output = path.join(cwd, pkg.module);
const input = path.join(cwd, 'src/index.ts');

// entry: path.join(paths.src, 'index.ts'),
const extensions = ['.ts', '.tsx', '.mjs', '.js', '.jsx', '.json'];

module.exports = {
        input,
        // externalise cm utils for size benefit
        external: [
            'prismjs',
            'react-dom',
            'moment',
            'react-select',
            'idb',
            'md5',
            'react-spring',
            'date-fns',
            'react-hotkeys',
            'react-focus-lock',
            'es7-object-polyfill',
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
            '@cmds/codeblock',
            '@cmds/button',
            '@cmds/form-hint',
            '@cmds/divider',
            '@cmds/status-badge',
            '@cmds/icon',
            '@cmds/input',
            '@cmds/select',
            '@cmds/tooltip',
            'react-router',
            'react-router-dom',
            '@cm-utils/dom-focus',
            '@cm-utils/hex-to-rgb',
            '@cm-utils/is-color-dark',
            '@cm-utils/react-click-outside',
            '@cm-utils/react-key-controls',
            '@cm-utils/react-toggle-active',
        ],
        plugins: [
            nodeResolve({
                extensions,
            }),
            ignoreImport({
                // Ignore all .scss and .css file imports while building the bundle
                extensions: ['.scss', '.css'],
                body: 'export default undefined;'
            }),
            commonjs(),
            babel({
                extensions,
            }),
            terser(),
            visualizer({
                filename: 'dist/stats.html',
            }),
        ],
        output: [
            {
                file: output,
                format: 'esm',
            },
        ],
    };