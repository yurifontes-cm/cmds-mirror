const webpack = require('webpack');
const path = require('path');
const package = require(path.join(process.cwd(), 'package.json'));
const ExtractTextWebpackPlugin = require('extract-text-webpack-plugin');
const {getIfUtils, removeEmpty} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');

const paths = {
    dist: path.join(process.cwd(), 'dist'),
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

        devtool: 'source-map',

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
                    exclude: [/node_modules/, paths.dist],
                },
                {
                    // loader: ['css-hot-loader'].concat(
                    //     ExtractTextWebpackPlugin.extract({
                    //         fallback: 'style-loader',
                    //         use: [
                    //             'css-loader',
                    //             {
                    //                 loader: 'postcss-loader',
                    //                 options: {
                    //                     plugins() {
                    //                         return [
                    //                             autoprefixer({
                    //                                 flexbox: 'no-2009',
                    //                                 grid: false,
                    //                             }),
                    //                         ];
                    //                     },
                    //                 },
                    //             },
                    //             {
                    //                 loader: 'sass-loader',
                    //             },
                    //         ],
                    //     })
                    // ),
                    use: [
                        'css-hot-loader',
                        'css-loader',
                        // 'postcss-loader',
                        'sass-loader',
                    ],
                    test: /\.scss$/,
                },
            ],
        },

        externals: {
            react: 'react',
            'react-dom': 'react-dom',
        },

        resolve: {
            extensions: ['.js', '.jsx', '.scss', '.css'],
            mainFields: ['main', 'webpack:entry'],
        },

        output: {
            filename: 'bundle.js',
            libraryTarget: 'umd',
            path: paths.dist,
        },

        plugins: [
            // new ExtractTextWebpackPlugin(fileHash('contenthash', 'css')),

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
