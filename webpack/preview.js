const webpack = require('webpack');
const path = require('path');
const package = require(path.join(process.cwd(), 'package.json'));
const ExtractTextWebpackPlugin = require('extract-text-webpack-plugin');
const { getIfUtils, removeEmpty } = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssoWebpackPlugin = require('csso-webpack-plugin').default;

const paths = {
    dist: path.join(process.cwd(), 'dist'),
    src: path.join(process.cwd(), 'src'),
    modules: path.join(process.cwd(), 'node_modules'),
    previewInput: path.join(process.cwd(), 'preview'),
    preview: path.join(process.cwd(), 'preview-output')
};

/*
 * We just need webpack devserver with a proxy setup
 */

module.exports = function(env = 'dev') {
    const { ifProd, ifNotProd, ifDev } = getIfUtils(env);
    const fileHash = function(type = 'chunkhash', ext = 'js') {
        return ifNotProd() ? `[name].${ext}` : `[name]-[${type}:8].${ext}`;
    };

    return {
        entry: `${paths.previewInput}/index.js`,
        devtool: false,

        devServer: {
            compress: true,
            contentBase: paths.preview,
            hot: true,
            inline: true,
            open: false,
            overlay: true,
            port: 5111,
            proxy: {
                '/': {
                    target: 'http://localhost:5105',
                    bypass(req) {
                        const { url } = req;
                    }
                }
            },
            stats: {
                assets: true,
                cached: false,
                cachedAssets: false,
                children: false,
                chunks: false,
                chunkModules: false,
                chunkOrigins: false,
                colors: true,
                depth: false,
                entrypoints: false,
                errors: true,
                errorDetails: true,
                hash: false,
                maxModules: 0,
                modules: false,
                performance: true
            },
            watchContentBase: true,
            watchOptions: {
                aggregateTimeout: 50,
                ignored: /node_modules/
            }
        },

        module: {
            rules: [
                {
                    test: /\.(t|j)sx?$/,
                    use: [
                        {
                            loader: 'babel-loader',
                            query: {
                                cacheDirectory: true
                            }
                        }
                    ],
                    include: [paths.src, paths.previewInput, `${paths.modules}/@cm-utils`, `${paths.modules}/@cmds`]
                },
                {
                    test: /\.(ttf|eot|woff|woff2)$/,
                    loader: 'file-loader',
                    options: {
                        name: 'fonts/[name].[ext]'
                    }
                },
                {
                    test: /\.scss$/,
                    use: [
                        'css-hot-loader',
                        MiniCssExtractPlugin.loader,
                        {
                            loader: 'css-loader',
                            options: {
                                minimize: true || {}
                            }
                        },
                        {
                            loader: 'postcss-loader',
                            options: {
                                plugins() {
                                    return [
                                        autoprefixer({
                                            flexbox: 'no-2009',
                                            grid: false
                                        })
                                    ];
                                }
                            }
                        },
                        {
                            loader: 'sass-loader'
                        }
                    ]
                }
            ]
        },

        resolve: {
            extensions: ['.js', '.jsx', '.ts', '.tsx', '.mjs'],
            mainFields: ['main', 'webpack:entry']
        },

        output: {
            filename: 'index.js',
            libraryTarget: 'commonjs',
            path: paths.preview
        },

        plugins: [
            new HtmlWebpackPlugin({
                template: './preview/index.html'
            }),
            new MiniCssExtractPlugin({
                filename: `component.css`
            }),
        ]
    };
};
