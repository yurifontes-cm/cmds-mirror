const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const {getIfUtils} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');
const {BundleAnalyzerPlugin} = require('webpack-bundle-analyzer');
const workboxPlugin = require('workbox-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ResourceHintWebpackPlugin = require('resource-hints-webpack-plugin');
const precss = require('precss');
const postcssImport = require('postcss-import');
const postcssFunction = require('postcss-functions');
const postcssVars = require('postcss-advanced-variables');
const postcssRgba = require('postcss-hexrgba');

const SW_NAME = 'sw_wb-cmds-website';

module.exports = function(env = 'dev') {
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
            stats: {
                assets: false,
                chunks: false,
                colors: false,
                errors: false,
                errorDetails: false,
                hash: false,
                version: false,
                timings: false,
                modules: false,
                reasons: false,
                children: false,
                performance: false,
                source: false,
                publicPath: false,
                warnings: false,
            },
        },
        devtool: ifProd ? 'none' : 'cheap-source-map',
        entry: ifProd ? './src/index.js' : ['react-hot-loader/patch', './src/index.js'],
        mode: ifProd ? 'production' : 'development',
        output: {
            chunkFilename: '[name].bundle.js',
            filename: '[name].js',
            path: path.resolve(__dirname, 'dist'),
        },

        optimization: {
            splitChunks: {
                chunks: 'async',
                cacheGroups: {
                    datepicker: {
                        test(module, chunks) {
                            const name = module.nameForCondition && module.nameForCondition();

                            return chunks.some((chunk) => {
                                return chunk.name === 'main' && /[\\/]date-picker[\\/]/.test(name);
                            });
                        },
                        priority: 4,
                        name: 'cmds-datepicker',
                        chunks: 'all',
                        enforce: true,
                    },
                    react: {
                        test(module, chunks) {
                            const name = module.nameForCondition && module.nameForCondition();

                            return chunks.some((chunk) => {
                                return (
                                    chunk.name === 'main' &&
                                    /[\\/](react|react-dom|react-router|react-router-dom)[\\/]/.test(name)
                                );
                            });
                        },
                        priority: 2,
                        name: 'react-libs',
                        chunks: 'all',
                        enforce: true,
                    },
                    cmds: {
                        test(module, chunks) {
                            const name = module.nameForCondition && module.nameForCondition();

                            return chunks.some((chunk) => {
                                return chunk.name === 'main' && /[\\/]@cmds[\\/]/.test(name);
                            });
                        },
                        priority: 3,
                        name: 'cmds-libs',
                        chunks: 'all',
                        enforce: true,
                    },

                    commons: {
                        test(module, chunks) {
                            const name = module.nameForCondition && module.nameForCondition();

                            return chunks.some((chunk) => {
                                return chunk.name === 'main' && /[\\/]node_modules[\\/]/.test(name);
                            });
                        },
                        priority: 1,
                        name: 'vendors',
                        chunks: 'all',
                        enforce: true,
                    },
                },
            },
        },

        plugins: [
            new HtmlWebpackPlugin({
                collapseBooleanAttributes: true,
                filename: 'index.html',
                title: 'CMDS Website',
                swFile: `${SW_NAME}.js`,
                inject: true,
                collapseInlineTagWhitespace: true,
                collapseWhitespace: true,
                decodeEntities: true,
                minifyCSS: true,
                minifyJS: true,
                preload: ['cmds-website.css', '*.js'],
                preventAttributesEscaping: true,
                //  prefetch: ['*.js'],
                removeAttributeQuotes: true,
                removeComments: true,
                removeEmptyAttributes: true,
                removeRedundantAttributes: true,
                removeScriptTypeAttributes: true,
                removeStyleLinkTypeAttributes: true,
                template: './public/index.html',
                useShortDoctype: true,
            }),
            new ResourceHintWebpackPlugin(),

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
            //     include: [/\.html$/, /\.js$/],
            //     runtimeCaching: [
            //         {
            //             handler: 'cacheFirst',
            //             urlPattern: /\.(?:png|jpg|jpeg|svg)$/,
            //             options: {
            //                 expiration: {
            //                     maxEntries: 60,
            //                     maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
            //                 },
            //                 cacheName: 'cmds-images',
            //             },
            //         },
            //         {
            //             handler: 'staleWhileRevalidate',
            //             urlPattern: /\.(?:js|css)$/,
            //             options: {
            //                 cacheName: 'cmds-static-resources',
            //             },
            //         },
            //         {
            //             handler: 'cacheFirst',
            //             urlPattern: /vendors.+.js$/,
            //             options: {
            //                 cacheName: 'cmds-vendors-cache',
            //             },
            //         },
            //     ],
            //     skipWaiting: true,
            //     swDest: `${SW_NAME}.js`,
            // }),
        ],

        performance: {
            maxAssetSize: 500000,
            maxEntrypointSize: 500000,
        },

        resolve: {
            extensions: ['.js', '.jsx', '.ts', '.tsx'],
            mainFields: ['cmds:components', 'module', 'main'],
        },

        module: {
            rules: [
                {
                    loader: 'babel-loader',
                    test: /\.(t|j)sx?$/,
                    options: {
                        cacheDirectory: true,
                    }
                },
                {
                    test: /\.md$/,
                    use: 'raw-loader',
                },
                {
                    loader: 'url-loader?limit=2097152', // 2MB file limit
                    test: /\.(gif|png|jpg)$/,
                },
                {
                    test: /\.scss$/,
                    use: [
                        MiniCssExtractPlugin.loader,
                        {
                            loader: 'css-loader',
                            options: {
                                minimize: true || {},
                            },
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
                },
                {
                    test: /\.css$/,
                    use: ['style-loader', 'css-loader'],
                },
            ],
        },
    };
};
