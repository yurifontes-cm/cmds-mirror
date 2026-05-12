const webpack = require('webpack');
const path = require('path');
const {BundleAnalyzerPlugin} = require('webpack-bundle-analyzer');

// Inline replacement for webpack-config-utils' getIfUtils — preserves the
// same call semantics: ifProd(then, otherwise) returns `then` when env has
// production=true, otherwise `otherwise`.
const getIfUtils = (env) => {
    const isProd = env && typeof env === 'object' && env.production === true;
    return {
        ifProd: (then, otherwise) => (isProd ? then : otherwise),
        ifNotProd: (then, otherwise) => (!isProd ? then : otherwise),
        ifDev: (then, otherwise) => (!isProd ? then : otherwise),
    };
};
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const paths = {
    dist: path.join(process.cwd(), 'dist'),
    src: path.join(process.cwd(), 'src'),
    modules: path.join(process.cwd(), 'node_modules'),
    assets: path.join(process.cwd(), 'assets'),
};

module.exports = function(env = 'dev') {
    const {ifProd, ifNotProd, ifDev} = getIfUtils(env);

    return {
        entry: './src/index',

        devtool: false,

        mode: ifProd() ? 'production' : 'development',

        module: {
            rules: [
                {
                    test: /\.mjs$/,
                    include: /node_modules/,
                    type: 'javascript/auto',
                },
                {
                    test: /\.(t|j)sx?$/,
                    use: [
                        {
                            loader: 'babel-loader',
                            options: {
                                cacheDirectory: true,
                            },
                        },
                    ],
                    include: [paths.src, `${paths.modules}/@cm-utils`, `${paths.modules}/@cmds`],
                },
                {
                    test: /\.(ttf|eot|woff|woff2)$/,
                    type: 'asset/resource',
                    generator: {
                        filename: 'fonts/[name][ext]',
                    },
                },
                {
                    test: /\.(gif|png|jpg)$/,
                    type: 'asset',
                    parser: {
                        dataUrlCondition: {maxSize: 2097152}, // 2MB
                    },
                },
                {
                    test: /\.(s|p)css$/,
                    use: [
                        MiniCssExtractPlugin.loader,
                        'css-loader',
                        'postcss-loader',
                    ],
                },
            ],
        },

        stats: {
            children: false,
        },
        externals: {
            react: 'react',
            prismjs: 'prismjs',
            'react-dom': 'react-dom',
            moment: 'moment',
            idb: 'idb',
            md5: 'md5',
            'react-spring': 'react-spring',
            'date-fns': 'date-fns',
            luxon: 'luxon',
            'react-hotkeys': 'react-hotkeys',
            'react-focus-lock': 'react-focus-lock',
            // add internally required dependencies
            // to reduce file size
            '@cmds/datepicker': '@cmds/datepicker',
            '@cmds/close-button': '@cmds/close-button',
            '@cmds/overflow-menu': '@cmds/overflow-menu',
            '@cmds/divider': '@cmds/divider',
            '@cmds/lozenge': '@cmds/lozenge',
            '@cmds/spacing': '@cmds/spacing',
            '@cmds/spinner': '@cmds/spinner',
            '@cmds/card': '@cmds/card',
            '@cmds/box': '@cmds/box',
            '@cmds/choice': '@cmds/choice',
            '@cmds/checkbox': '@cmds/checkbox',
            '@cmds/radio': '@cmds/radio',
            '@cmds/codeblock': '@cmds/codeblock',
            '@cmds/button': '@cmds/button',
            '@cmds/form-hint': '@cmds/form-hint',
            '@cmds/status-badge': '@cmds/status-badge',
            '@cmds/icon': '@cmds/icon',
            '@cmds/input': '@cmds/input',
            '@cmds/select': '@cmds/select',
            '@cmds/tooltip': '@cmds/tooltip',
            'react-router': 'react-router',
            'react-router-dom': 'react-router-dom',
            '@cm-utils/dom-focus': '@cm-utils/dom-focus',
            '@cm-utils/hex-to-rgb': '@cm-utils/hex-to-rgb',
            '@cm-utils/is-color-dark': '@cm-utils/is-color-dark',
            '@cm-utils/react-click-outside': '@cm-utils/react-click-outside',
            '@cm-utils/react-key-controls': '@cm-utils/react-key-controls',
            '@cm-utils/react-toggle-active': '@cm-utils/react-toggle-active',
            // solar
            '@solar/react-avatar': '@solar/react-avatar',
            '@solar/react-button': '@solar/react-button',
            '@solar/react-checkbox': '@solar/react-checkbox',
            '@solar/react-choice-panel': '@solar/react-choice-panel',
            '@solar/react-file-input': '@solar/react-file-input',
            '@solar/react-input': '@solar/react-input',
            '@solar/react-radio': '@solar/react-radio',
            '@solar/react-select': '@solar/react-select',
            '@solar/react-slider': '@solar/react-slider',
            '@solar/react-textarea': '@solar/react-textarea',
            '@solar/react-toggle': '@solar/react-toggle',
            '@solar/react-tooltip': '@solar/react-tooltip',
            '@solar/react-link': '@solar/react-link',
        },

        resolve: {
            extensions: ['.js', '.jsx', '.tsx', '.ts', '.mjs'],
            mainFields: ['main', 'webpack:entry'],
        },

        output: {
            filename: 'index.js',
            library: {type: 'commonjs'},
            path: paths.dist,
            pathinfo: false,
        },

        plugins: [
            ifDev(
                new BundleAnalyzerPlugin({
                    analyzerMode: 'static',
                    logLevel: 'silent',
                    openAnalyzer: false,
                    reportFilename: 'js-bundle.html',
                })
            ),
            new MiniCssExtractPlugin({
                filename: `component.css`,
            }),
            new webpack.DefinePlugin({
                'process.env.NODE_ENV': JSON.stringify('production'),
            }),
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: paths.src,
                        to: paths.dist,
                        globOptions: {
                            ignore: ['**/*.spec.js', '**/*.ts', '**/*.tsx', '**/*.jsx', '**/*.scss', '**/*.snap', '**/.DS_Store'],
                        },
                    },
                    {
                        from: `${paths.src}/DocumentedVariables.scss`,
                        to: paths.dist,
                        noErrorOnMissing: true,
                    },
                    {
                        from: `${paths.src}/ComponentVariables.scss`,
                        to: paths.dist,
                        noErrorOnMissing: true,
                    },
                ],
            }),
        ].filter(Boolean),
    };
};
