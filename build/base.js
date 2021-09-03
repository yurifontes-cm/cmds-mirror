const webpack = require('webpack');
const path = require('path');
const {getIfUtils} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');
const {BundleAnalyzerPlugin} = require('webpack-bundle-analyzer');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssoWebpackPlugin = require('csso-webpack-plugin').default;
const CopyWebpackPlugin = require('copy-webpack-plugin');
const shell = require('shelljs');
const precss = require('precss');
const postcssImport = require('postcss-import');
const postcssFunction = require('postcss-functions');
const postcssVars = require('postcss-advanced-variables');
const postcssRgba = require('postcss-hexrgba');
const chalk = require('chalk');

const paths = {
    dist: path.join(process.cwd(), 'dist'),
    src: path.join(process.cwd(), 'src'),
    modules: path.join(process.cwd(), 'node_modules'),
    assets: path.join(process.cwd(), 'assets'),
};

module.exports = function(env = 'dev') {
    const {ifProd, ifNotProd, ifDev} = getIfUtils(env);
    const fileHash = function(type = 'chunkhash', ext = 'js') {
        return ifNotProd() ? `[name].${ext}` : `[name]-[${type}:8].${ext}`;
    };

    return {
        entry: {
            // Based on the cwd
        },

        devtool: false,

        mode: ifProd ? 'production' : 'development',

        module: {
            rules: [
                {
                    test: /\.(t|j)sx?$/,
                    use: [
                        {
                            loader: 'babel-loader',
                            query: {
                                cacheDirectory: true,
                            },
                        },
                    ],
                    include: [paths.src, `${paths.modules}/@cm-utils`, `${paths.modules}/@cmds`],
                },
                {
                    test: /\.(ttf|eot|woff|woff2)$/,
                    loader: 'file-loader',
                    options: {
                        name: 'fonts/[name].[ext]',
                    },
                },
                {
                    loader: 'url-loader?limit=2097152', // 2MB file limit
                    test: /\.(gif|png|jpg)$/,
                },
                {
                    test: /\.scss$/,
                    use: [
                        'css-hot-loader',
                        MiniCssExtractPlugin.loader,
                        {
                            loader: 'css-loader',
                        },
                        {
                            loader: 'postcss-loader',
                            options: {
                                ident: 'postcss',
                                parser: 'postcss-scss',
                                plugins() {
                                    return [
                                        postcssImport({}),
                                        postcssVars(),
                                        postcssRgba(),
                                        postcssFunction({
                                            functions: {
                                                rem(pixel) {
                                                    if (isNaN(pixel)) {
                                                        console.log(chalk.red('Error: Broken rem function call'));
                                                        process.exit(1);
                                                    }
                                                    return pixel / 16 + 'rem';
                                                },
                                                em(pixel) {
                                                    if (isNaN(pixel)) {
                                                        console.log(chalk.red('Error: Broken em function call'));
                                                        process.exit(1);
                                                    }
                                                    return pixel / 16 + 'em';
                                                },
                                            },
                                        }),
                                        precss(),
                                        autoprefixer({
                                            flexbox: 'no-2009',
                                            grid: false,
                                        }),
                                    ];
                                },
                            },
                        },
                    ],
                },
            ],
        },

        externals: {
            react: 'react',
            prismjs: 'prismjs',
            'react-dom': 'react-dom',
            moment: 'moment',
            'react-select': 'react-select',
            idb: 'idb',
            md5: 'md5',
            'react-spring':'react-spring',
            'date-fns': 'date-fns',
            'react-hotkeys': 'react-hotkeys',
            'react-focus-lock': 'react-focus-lock',
            'es7-object-polyfill': 'es7-object-polyfill',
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
            '@cmds/codeblock': '@cmds/codeblock',
            '@cmds/button': '@cmds/button',
            '@cmds/form-hint': '@cmds/form-hint',
            '@cmds/divider': '@cmds/divider',
            '@cmds/status-badge': '@cmds/status-badge',
            '@cmds/icon': '@cmds/icon',
            '@cmds/input': '@cmds/input',
            '@cmds/select': '@cmds/select',
            '@cmds/tooltip': '@cmds/tooltip',
            '@cmds/dark-mode-provider': '@cmds/dark-mode-provider',
            '@cm-utils/dom-focus': '@cm-utils/dom-focus',
            '@cm-utils/hex-to-rgb': '@cm-utils/hex-to-rgb',
            '@cm-utils/is-color-dark': '@cm-utils/is-color-dark',
            '@cm-utils/react-click-outside': '@cm-utils/react-click-outside',
            '@cm-utils/react-key-controls': '@cm-utils/react-key-controls',
            '@cm-utils/react-toggle-active': '@cm-utils/react-toggle-active',
        },

        resolve: {
            extensions: ['.js', '.jsx', '.tsx', '.ts', '.mjs'],
            mainFields: ['main', 'webpack:entry'],
        },

        output: {
            filename: 'index.js',
            libraryTarget: 'commonjs',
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
            new CssoWebpackPlugin(),
            new webpack.DefinePlugin({
                'process.env': {
                    NODE_ENV: '"production"',
                },
            }),
            new CopyWebpackPlugin([
                {
                    from: paths.src,
                    to: paths.dist,
                    ignore: ['*.spec.js', '*.ts', '*.tsx', '*.jsx', '*.scss', '*.snap', '*.DS_Store'],
                },
            ]),
        ],
    };
};
