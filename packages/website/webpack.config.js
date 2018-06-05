const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const {getIfUtils, removeEmpty} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');

module.exports = function (env = 'dev') {
    const {ifProd, ifDev} = getIfUtils(env);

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
        },
        devtool: ifProd ? 'none' : 'cheap-source-map',
        entry: ifProd ? ['./src/index.js'] : ['react-hot-loader/patch', './src/index.js'],
        mode: ifProd ? 'production' : 'development',
        output: {
            filename: '[name].js',
            path: path.resolve(__dirname, 'dist'),
        },

        plugins: [
            new HtmlWebpackPlugin({
                filename: 'index.html',
                inject: true,
                template: './public/index.html',
            }),
        ],

        performance: {
            maxAssetSize: 400000,
            maxEntrypointSize: 400000,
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
                    test: /\.css$/,
                    use: ['style-loader', 'css-loader'],
                },
            ],
        },
    };
};
