import resolve from 'rollup-plugin-node-resolve';
import commonjs from 'rollup-plugin-commonjs';
import babel from 'rollup-plugin-babel';
import minify from 'rollup-plugin-minify-es';
import postcss from 'rollup-plugin-postcss';
import bundleSize from 'rollup-plugin-bundle-size';
import path from 'path';
const cwd = process.cwd();

const ENV = process.env.NODE_ENV;

const pkg = require(path.join(process.cwd(), 'package.json'));

const output = path.join(cwd, pkg.module);
const input = path.join(cwd, 'src');

// entry: path.join(paths.src, 'index.ts'),
const extensions = ['.ts', '.tsx', '.mjs', '.js', '.jsx', '.json'];

export default [
    {
        input,
        // externalise cm utils for size benefit
        external: [
            'prismjs',
            'react-select',
            'react',
            'react-dom',
            'preact',
            'moment',
            'react-router-dom',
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
            'react-router',
            'react-router-dom',
        ],
        plugins: [
            babel({
                extensions,
            }),

            // only used for extraction
            postcss({
                extract: true,
                plugins: [],
                parser: 'postcss-scss',
            }),

            resolve({
                extensions,
            }),

            commonjs({
                include: '/node_modules/**',
                namedExports: {
                    'node_modules/@cm-utils/dom-click-outside/index.js': ['domClickOutside']
                }
            }),

            minify(),
            bundleSize(),
        ],
        output: [
            {
                file: output,
                format: 'esm',
            },
        ],
    },
];