const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const getIfUtils = (env) => {
    const isProd = env && typeof env === 'object' && env.production === true;
    return {
        ifProd: (then, otherwise) => (isProd ? then : otherwise),
    };
};
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const cwd = process.cwd();

const paths = {
    dist: path.join(cwd, 'preview-output'),
    modules: path.join(cwd, 'node_modules'),
    src: path.join(cwd, 'preview'),
};

const babelPlugins = [];

const legacyBrowserList = ['last 2 versions'];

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
            plugins: babelPlugins,
        }),
    },
};

const cssRule = {
    test: /\.(s|p)?css$/,
    use: [
        MiniCssExtractPlugin.loader,
        'css-loader',
        'postcss-loader',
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

module.exports = function(env = 'dev') {
    const {ifProd} = getIfUtils(env);

    return {
        context: paths.src,
        devServer: {
            compress: true,
            hot: true,
            open: true,
            allowedHosts: 'all',
            host: '0.0.0.0',
            port: 5001,
            client: {
                overlay: true,
            },
            devMiddleware: {
                publicPath: '/',
            },
            historyApiFallback: {
                index: '/',
            },
        },
        watchOptions: {
            aggregateTimeout: 50,
            ignored: /node_modules/,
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
        devtool: ifProd() ? false : 'cheap-source-map',
        entry: ['@cm-utils/polyfills', './index.js'],
        mode: 'development',
        module: {
            rules: [
                {
                    test: /\.mjs$/,
                    include: /node_modules/,
                    type: 'javascript/auto',
                },
                {
                    test: /\.(otf|ttf|eot|woff|woff2)$/,
                    type: 'asset/resource',
                    generator: {
                        filename: '[name][ext]',
                    },
                },
                cssRule,
                javascriptRule,
            ],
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
