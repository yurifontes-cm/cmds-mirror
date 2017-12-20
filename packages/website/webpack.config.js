const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const {getIfUtils, removeEmpty} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');

module.exports = function (env = 'dev') {
    const {ifProd, ifDev} = getIfUtils(env);

    return {
        devtool: ifProd ? 'none' : 'cheap-source-map',
        entry: ifProd ? ['./src/index.js'] : ['react-hot-loader/patch', './src/index.js'],
        devServer: {
            // Fallback to '/index.html' for SPA's
            historyApiFallback: true,
            // Error overlay for console errors
            overlay: true,
            watchOptions: {
                ignored: /node_modules/,
            },
            stats: {
                assets: true,
                version: false,
                hash: false,
                timings: false,
                chunks: false,
                chunkModules: true,
            },
        },
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: '[name].js',
        },
        plugins: removeEmpty([
            new HtmlWebpackPlugin({
                filename: 'index.html',
                inject: true,
                template: './public/index.html',
            }),
            new webpack.optimize.CommonsChunkPlugin({
                name: 'vendor',
                minChunks: module => {
                    return module.context && module.context.indexOf('node_modules') !== -1;
                },
            }),
            ifProd(
                new webpack.DefinePlugin({
                    'process.env': {
                        NODE_ENV: JSON.stringify('production'),
                    },
                })
            ),
        ]),
        resolve: {
            extensions: ['.js', '.jsx'],
            mainFields: ['cmds:components', 'module', 'main'],
        },
        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    loader: 'babel-loader',
                    exclude: [/node_modules/, /dist/],
                },
                {
                    use: [
                        'style-loader',
                        'css-loader',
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
                        'sass-loader',
                    ],
                    test: /\.scss$/,
                },
                {
                    use: ['style-loader', 'css-loader'],
                    test: /\.css$/,
                },
            ],
        },
    };
};
