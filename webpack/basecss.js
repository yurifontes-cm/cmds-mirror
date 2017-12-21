const webpack = require('webpack');
const path = require('path');
const package = require(path.join(process.cwd(), 'package.json'));
const ExtractTextWebpackPlugin = require('extract-text-webpack-plugin');
const {getIfUtils, removeEmpty} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const paths = {
    dist: path.join(process.cwd(), 'dist'),
};

module.exports = function(env = 'dev') {
    const {ifProd, ifNotProd, ifDev} = getIfUtils(env);

    return {
        entry: {
            // Based on the cwd
        },

        devtool: false,

        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    use: [
                        {
                            loader: 'babel-loader',
                            query: {
                                cacheDirectory: true,
                            },
                        },
                    ],
                },
                {
                    test: /\.s?css$/,
                    loader: ExtractTextWebpackPlugin.extract({
                        fallback: 'style-loader',
                        use: [
                            {
                                loader: 'css-loader',
                                options: {
                                    minimize:
                                        true ||
                                        {
                                            /* CSSNano Options */
                                        },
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
                            },
                        ],
                    }),
                },
            ],
        },

        externals: {
            react: 'react',
            'react-dom': 'react-dom',
        },

        resolve: {
            extensions: ['.js', '.jsx'],
            mainFields: ['main', 'webpack:entry'],
        },

        output: {
            filename: 'index.js',
            libraryTarget: 'umd',
            path: paths.dist,
        },

        plugins: [
            new CopyWebpackPlugin([
                {
                    from: {
                        glob: `${process.cwd()}/**/**/**/*.scss`,
                        dot: true,
                    },
                    to: path.join(process.cwd(), 'dist'),
                },
            ]),
            new ExtractTextWebpackPlugin({
                filename: 'cmds.css',
                disable: false,
                allChunks: true,
            }),

            new webpack.DefinePlugin({
                'process.env': {
                    NODE_ENV: '"production"',
                },
            }),

            new webpack.optimize.UglifyJsPlugin({
                dead_code: true,
                mangle: false,
                beautify: true,
                comments: true,
                compress: {
                    warnings: false,
                },
            }),
        ],
    };
};
