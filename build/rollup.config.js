const {nodeResolve} = require('@rollup/plugin-node-resolve');
const commonjs = require('@rollup/plugin-commonjs');
const {terser} = require('rollup-plugin-terser');
const babel = require('rollup-plugin-babel');
const {visualizer} = require('rollup-plugin-visualizer');
const ignoreImport = require('rollup-plugin-ignore-import');
const path = require('path');
const cwd = process.cwd();
const peerDepsExternal = require('rollup-plugin-peer-deps-external');

const pkg = require(path.join(process.cwd(), 'package.json'));

const output = path.join(cwd, pkg.module);
const input = path.join(cwd, 'src/index.ts');

// entry: path.join(paths.src, 'index.ts'),
const extensions = ['.ts', '.tsx', '.mjs', '.js', '.jsx', '.json'];

const externalPlugins = [
    'react',
    'prismjs',
    'react-dom',
    'moment',
    'idb',
    'md5',
    'react-spring',
    'date-fns',
    'react-hotkeys',
    'react-focus-lock',
    'es7-object-polyfill',
    // cmds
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
    '@cmds/divider',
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
    // react router
    'react-router',
    'react-router-dom',
    // cm utils
    '@cm-utils/dom-focus',
    '@cm-utils/hex-to-rgb',
    '@cm-utils/is-color-dark',
    '@cm-utils/react-click-outside',
    '@cm-utils/react-key-controls',
    '@cm-utils/react-toggle-active',
];

module.exports = {
        input,
        // externalise cm utils for size benefit
        external: externalPlugins,
        plugins: [
            peerDepsExternal(),
            nodeResolve({
                extensions,
                skip: externalPlugins,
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