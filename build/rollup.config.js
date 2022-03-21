
   
// import resolve from '@rollup/plugin-node-resolve';
// import commonjs from '@rollup/plugin-commonjs';
// import { terser } from 'rollup-plugin-terser';

// import babel from 'rollup-plugin-babel';
// import postcss from 'rollup-plugin-postcss';
// import path from 'path';

const {nodeResolve} = require('@rollup/plugin-node-resolve');
const commonjs = require('@rollup/plugin-commonjs');
const {terser} = require('rollup-plugin-terser');
const babel = require('rollup-plugin-babel');
const postcss = require('rollup-plugin-postcss');
const path = require('path');
const ignoreImport = require('rollup-plugin-ignore-import');

const cwd = process.cwd();

const pkg = require(path.join(process.cwd(), 'package.json'));

const output = path.join(cwd, pkg.module);
const input = path.join(cwd, 'src/index.ts');

console.log('INPUT IS: ', input);

// entry: path.join(paths.src, 'index.ts'),
const extensions = ['.ts', '.tsx', '.mjs', '.js', '.jsx', '.json'];


module.exports = {
        input,
        // externalise cm utils for size benefit
        external: [
            'prismjs',
            'react-select',
            'preact',
            'moment',
            '@cm-utils/curry',
            '@cm-utils/prop',
            '@cm-utils/uniq',
            '@cm-utils/keys',
            '@cm-utils/is-nil',
            '@cm-utils/insert',
            '@cmds/button',
            '@cmds/form-hint',
            '@cmds/divider',
            '@cmds/status-badge',
            '@cmds/icon',
            '@cmds/input',
            '@cmds/select',
            '@cmds/tooltip',
            '@cmds/close-button',
            '@cm-utils/hex-to-rgb',
            '@cm-utils/is-color-dark',
            '@cm-utils/react-click-outside',
            '@cm-utils/react-key-controls',
            '@cm-utils/react-toggle-active',
            '@cm-utils/dom-focus',
            'react',
            'react-dom',
            'react-router',
            'react-router-dom',
        ],
        plugins: [
            
            nodeResolve({
                extensions,
            }),
            ignoreImport({
                // Ignore all .scss and .css file imports while building the bundle
                extensions: ['.scss', '.css'],
                // Optional: replace body for ignored files. Default value is "export default undefined;"
                body: 'export default undefined;'
            }),
            commonjs(),
            babel({
                extensions,
            }),
            
            terser(),
        ],
        output: [
            {
                file: output,
                format: 'esm',
            },
        ],
    };