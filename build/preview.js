const path = require('path');
const {getIfUtils} = require('webpack-config-utils');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const autoprefixer = require('autoprefixer');
const precss = require('precss');
const postcssImport = require('postcss-import');
const postcssFunction = require('postcss-functions');
const postcssVars = require('postcss-advanced-variables');
const postcssRgba = require('postcss-hexrgba');

const cwd = process.cwd();

const paths = {
    dist: path.join(cwd, 'preview-output'),
    modules: path.join(cwd, 'node_modules'),
    src: path.join(cwd, 'preview'),
};

const preactPluginSet = [
    [
        'module-resolver',
        {
            alias: {
                react: 'preact-compat',
                'react-dom': 'preact-compat',
                // Not necessary unless you consume a module using `createClass`
                'create-react-class': 'preact-compat/lib/create-react-class',
                // Not necessary unless you consume a module requiring `react-dom-factories`
                'react-dom-factories': 'preact-compat/lib/react-dom-factories',
            },
            root: ['.'],
        },
    ],
];

const {argv} = process;
const [preset] = argv.slice(-1);

const getPlugins = (presetType) => {
    return presetType === 'preact' ? preactPluginSet : [];
};

const defaultPluginSet = ['@babel/plugin-proposal-class-properties', '@babel/plugin-proposal-object-rest-spread'];

const configuredPlugins = [...defaultPluginSet, ...getPlugins(preset), 'react-hot-loader/babel'];

const legacyBrowserList = ['ie >= 11', 'last 2 versions'];

const configureBabel = ({browsers = [], presets = [], plugins = []}) => {
    return {
        cacheDirectory: true,
        plugins,
        presets: [
            [
                '@babel/preset-typescript',
                {
                    allExtensions: true,
                    isTSX: true,
                },
            ],
            '@babel/preset-react',
            [
                '@babel/preset-env',
                {
                    debug: false,
                    modules: false,
                    targets: {
                        browsers,
                    },
                    useBuiltIns: 'entry',
                    corejs: 3,
                },
            ],
            ...presets,
        ],
    };
};

const javascriptRule = {
    test: /\.(j|t)sx?$/,
    exclude: /node_modules\/(?!(@cm-utils|@cmds)\/).*/,
    use: {
        loader: 'babel-loader',
        options: configureBabel({
            browsers: legacyBrowserList,
            plugins: configuredPlugins,
        }),
    },
};

const cssRule = {
    test: /\.s?css$/,
    use: [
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
                                    return pixel / 16 + 'rem';
                                },
                                em(pixel) {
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
};

const pluginBaseConfiguration = {
    htmlwebpack: {
        collapseBooleanAttributes: true,
        collapseInlineTagWhitespace: true,
        collapseWhitespace: true,
        decodeEntities: true,
        minifyCSS: false,
        minifyJS: false,
        preventAttributesEscaping: true,
        removeAttributeQuotes: true,
        removeComments: true,
        removeEmptyAttributes: true,
        removeRedundantAttributes: true,
        removeScriptTypeAttributes: true,
        removeStyleLinkTypeAttributes: true,
        useShortDoctype: true,
    },
};

const baseConfiguration = {
    devServer: {
        compress: true,
        hot: true,
        inline: true,
        open: true,
        overlay: true,
        stats: {
            assets: false,
            cached: false,
            cachedAssets: false,
            children: false,
            chunks: false,
            chunkModules: false,
            chunkOrigins: false,
            colors: false,
            depth: false,
            entrypoints: false,
            errors: false,
            errorDetails: false,
            hash: false,
            maxModules: 0,
            modules: false,
            performance: false,
        },
        watchContentBase: false,
        watchOptions: {
            aggregateTimeout: 50,
            ignored: /node_modules/,
        },
    },
    optimization: {
        
        splitChunks: {
            cacheGroups: {
                commons: {
                    test: /[\\/]node_modules[\\/]/,
                    name: 'vendors',
                    chunks: 'all',
                },
            },
        },
    },
    stats: {
        colors: false,
        hash: false,
        timings: false,
        assets: false,
        chunks: false,
        chunkModules: false,
        modules: false,
        children: false,
    },
    resolve: {
        extensions: ['.js', '.jsx', '.css', '.ts', '.tsx', '.mjs'],
    },
    module: {
        rules: [
            {
                loader: 'file-loader',
                options: {
                    name: '[name].[ext]',
                    // outputPath: '/',
                    // publicPath: '/',
                },
                test: /\.(otf|ttf|eot|woff|woff2)$/,
            }, javascriptRule, cssRule],
    },
};

module.exports = function(env = 'dev') {
    const {ifProd} = getIfUtils(env);

    return {
        ...baseConfiguration,
        context: paths.src,
        devServer: {
            ...baseConfiguration.devServer,
            historyApiFallback: {
                index: '/',
            },
            port: 5001,
            publicPath: '/',
        },
        devtool: ifProd ? 'none' : 'cheap-source-map',
        entry: ['@cm-utils/polyfills', 'react-hot-loader/patch', './index.js'],
        mode: 'development',
        module: {
            rules: [{
                loader: 'file-loader',
                options: {
                    name: '[name].[ext]',
                    // outputPath: '/',
                    // publicPath: '/',
                },
                test: /\.(otf|ttf|eot|woff|woff2)$/,
                }, cssRule, javascriptRule,],
        },
        output: {
            chunkFilename: '[name].bundle.js',
            filename: '[name].js',
            path: paths.dist,
            pathinfo: false,
        },
        plugins: [
            new HtmlWebpackPlugin({
                ...pluginBaseConfiguration.htmlwebpack,
                template: path.join(cwd, './preview/index.html'),
                title: 'some website',
            }),
            new MiniCssExtractPlugin({
                filename: 'preview.css',
            }),
        ],
    };
};
