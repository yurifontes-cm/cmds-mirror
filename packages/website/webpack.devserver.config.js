const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');

const fontRule = {
    test: /\.(otf|ttf|eot|woff|woff2)$/,
    type: 'asset/resource',
    generator: {
        filename: '[name][ext]',
        publicPath: '/',
    },
};

const imageRule = {
    test: /\.(png|jpg|jpeg|gif|ico|svg)$/,
    type: 'asset/resource',
    generator: {
        filename: '[name][ext]',
    },
};

const cssRule = {
    test: /\.(scss|css)$/,
    use: [
        MiniCssExtractPlugin.loader,
        {
            loader: 'css-loader',
            options: {
                modules: false,
                url: false,
            },
        },
        'postcss-loader',
    ],
};

module.exports = function() {
    return {
        devServer: {
            compress: true,
            allowedHosts: 'all',
            host: '0.0.0.0',
            static: {
                directory: path.join(__dirname, 'dist'),
            },
            historyApiFallback: true,
            hot: true,
            open: true,
            client: {
                overlay: true,
            },
        },
        watchOptions: {
            ignored: /node_modules/,
        },
        devtool: 'source-map',
        entry: './src/index.jsx',
        mode: 'development',
        output: {
            chunkFilename: '[name].bundle.js',
            filename: '[name].js',
            path: path.resolve(__dirname, 'dist'),
        },

        plugins: [
            new NodePolyfillPlugin(),
            new HtmlWebpackPlugin({
                collapseBooleanAttributes: true,
                filename: 'index.html',
                title: 'CMDS Website',
                inject: true,
                collapseInlineTagWhitespace: true,
                collapseWhitespace: true,
                decodeEntities: true,
                minifyCSS: true,
                minifyJS: true,
                preload: ['cmds-website.css', '*.js'],
                preventAttributesEscaping: true,
                removeAttributeQuotes: true,
                removeComments: true,
                removeEmptyAttributes: true,
                removeRedundantAttributes: true,
                removeScriptTypeAttributes: true,
                removeStyleLinkTypeAttributes: true,
                template: './public/index.html',
                useShortDoctype: true,
            }),

            new MiniCssExtractPlugin({
                filename: 'cmds-website.css',
            }),
            new webpack.DefinePlugin({
                IS_PUBLIC: JSON.stringify(false),
                GIT_PATH: JSON.stringify('https://git.campmon.com/CMDS/cmds/tree/master/packages/'),
            }),
        ],

        performance: {
            maxAssetSize: 500000,
            maxEntrypointSize: 500000,
        },

        ignoreWarnings: [
            {
                module: /@cmds\/.*\/dist\/component\.css/,
                message: /@charset must precede all other statements/,
            },
        ],

        resolve: {
            extensions: ['.js', '.jsx', '.ts', '.tsx'],
            mainFields: ['cmds:components', 'module', 'main'],
            fallback: {
                'path': false,
            },
        },

        module: {
            rules: [
                {
                    loader: 'babel-loader',
                    test: /\.(t|j)sx?$/,
                    options: {
                        cacheDirectory: true,
                    },
                },
                {
                    test: /\.md$/,
                    type: 'asset/source',
                },
                imageRule,
                fontRule,
                cssRule,
            ],
        },
    };
};
