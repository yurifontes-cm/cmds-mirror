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
            contentBase: path.join(__dirname, 'dist'),
            compress: true,
            // Fallback to '/index.html' for SPA's
            historyApiFallback: true,
            // Error overlay for console errors
            overlay: true,
            watchOptions: {
                ignored: /node_modules/,
            },
        },
        mode: ifProd ? 'production' : 'development',
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: '[name].js',
        },

        performance: {
            maxEntrypointSize: 400000,
            maxAssetSize: 400000,
        },

        resolve: {
            extensions: ['.js', '.jsx'],
            mainFields: ['cmds:components', 'module', 'main'],
        },
        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    loader: 'babel-loader',
                    exclude: [
                        /dist/,
                        /node_modules\/(?!(@cm-utils)\/).*/,
                    ],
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
