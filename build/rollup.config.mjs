import {nodeResolve} from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import {babel} from '@rollup/plugin-babel';
import {visualizer} from 'rollup-plugin-visualizer';
import path from 'path';
import {readFileSync} from 'fs';

const cwd = process.cwd();
const pkg = JSON.parse(readFileSync(path.join(cwd, 'package.json'), 'utf8'));

// Replace .scss/.css imports with an empty module — CSS is bundled separately via webpack.
const ignoreStyles = () => ({
    name: 'ignore-styles',
    load(id) {
        return /\.(scss|css)$/.test(id) ? 'export default undefined;' : null;
    },
});

// Inline replacement for rollup-plugin-peer-deps-external — reads the
// consumer package.json's peerDependencies and excludes them from the
// bundle (consumers provide their own copy).
const peerDepsExternal = () => {
    const peers = Object.keys(pkg.peerDependencies || {});
    return {
        name: 'peer-deps-external',
        options(opts) {
            const existing = opts.external;
            const isExternal = (id) =>
                peers.some((p) => id === p || id.startsWith(`${p}/`)) ||
                (typeof existing === 'function' ? existing(id) : Array.isArray(existing) && existing.includes(id));
            return {...opts, external: isExternal};
        },
    };
};

const output = path.join(cwd, pkg.module);
const input = path.join(cwd, 'src/index.ts');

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
    'luxon',
    'react-hotkeys',
    'react-focus-lock',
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

export default {
    input,
    external: externalPlugins,
    plugins: [
        peerDepsExternal(),
        nodeResolve({
            extensions,
        }),
        ignoreStyles(),
        commonjs(),
        babel({
            extensions,
            babelHelpers: 'bundled',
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
