const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const {getIfUtils} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');
const {BundleAnalyzerPlugin} = require('webpack-bundle-analyzer');
const workboxPlugin = require('workbox-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const SW_NAME = 'sw_wb-cmds-website';

module.exports = function (env = 'dev') {
    const {ifProd} = getIfUtils(env);

    return {
        devServer: {
            compress: true,
            contentBase: path.join(__dirname, 'dist'),
            // Fallback to '/index.html' for SPA's
            historyApiFallback: true,
            // Error overlay for console errors
            overlay: true,
            watchOptions: {
                ignored: /node_modules/,
            },
            hot: true,
            inline: true,
            open: false,
            watchContentBase: false,
            overlay: true,
            stats: {
                assets: false,
                colors: true,
                hash: false,
                version: false,
                timings: true,
                chunks: true,
                modules: false,
                reasons: false,
                children: false,
                performance: true,
                source: false,
                errors: true,
                errorDetails: false,
                warnings: false,
                publicPath: false,
            },
        },
        devtool: ifProd ? 'none' : 'cheap-source-map',
        entry: ifProd ? ['./src/index.js'] : ['react-hot-loader/patch', './src/index.js'],
        mode: ifProd ? 'production' : 'development',
        output: {
            filename: '[name].js',
            chunkFilename: '[name].bundle.js',
            path: path.resolve(__dirname, 'dist'),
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

        plugins: [
            new HtmlWebpackPlugin({
                filename: 'index.html',
                inject: true,
                template: './public/index.html',
                collapseBooleanAttributes: true,
                collapseInlineTagWhitespace: true,
                collapseWhitespace: true,
                decodeEntities: true,
                minifyCSS: true,
                minifyJS: true,
                preventAttributesEscaping: true,
                removeAttributeQuotes: true,
                removeComments: true,
                removeEmptyAttributes: true,
                removeRedundantAttributes: true,
                removeScriptTypeAttributes: true,
                removeStyleLinkTypeAttributes: true,
                useShortDoctype: true,
            }),
            new webpack.NamedModulesPlugin(),
            new BundleAnalyzerPlugin({
                analyzerMode: 'static',
                logLevel: 'silent',
                openAnalyzer: false,
            }),
            new MiniCssExtractPlugin({
                filename: 'cmds-website.css',
            }),
            // new workboxPlugin.GenerateSW({
            //     clientsClaim: true,
            //     runtimeCaching: [
            //         {
            //             handler: 'cacheFirst',
            //             urlPattern: new RegExp('^https://secure.gravatar.com/avatar'),
            //             options: {
            //                 cacheName: 'gravatar-cache',
            //                 cacheableResponse: {
            //                     statuses: [0, 200],
            //                 },
            //             },
            //         },
            //     ],
            //     skipWaiting: true,
            //     swDest: path.join('./dist', `${SW_NAME}.js`),
                
            // }),
        ],

        performance: {
            maxAssetSize: 500000,
            maxEntrypointSize: 500000,
        },

        resolve: {
            extensions: ['.js', '.jsx'],
            mainFields: ['cmds:components', 'module', 'main'],
        },

        module: {
            rules: [
                {
                    exclude: [
                        /dist/,
                        /node_modules\/(?!(@cm-utils)\/).*/,
                    ],
                    loader: 'babel-loader',
                    test: /\.jsx?$/,
                },
                {
                    test: /\.scss$/,
                    use: [MiniCssExtractPlugin.loader, {
                        loader: 'css-loader',
                        options: {
                            minimize: true || {},
                        },
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            plugins() {
                                return [
                                    autoprefixer({
                                        flexbox: 'no-2009',
                                        grid: false,
                                    }),
                                ];
                            },
                        },
                    },
                    {
                        loader: 'sass-loader',
                        options: {
                            includePaths: ['./src', './node_modules'],
                        },
                    }],
                },
                {
                    test: /\.css$/,
                    use: ['style-loader', 'css-loader'],
                },
            ],
        },
    };
};
