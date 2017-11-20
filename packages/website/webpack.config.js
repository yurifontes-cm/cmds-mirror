const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const webpack = require('webpack');

module.exports = {
    devtool: 'source-map',
    entry: {
        index: './src/index.js',
    },
    devServer: {
        // Fallback to '/index.html' for SPA's
        historyApiFallback: true,
        // Error overlay for console errors
        overlay: true,
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
    },
    plugins: [
        new HtmlWebpackPlugin({
            filename: 'index.html',
            inject: true,
            template: './public/index.html',
        }),
        new webpack.optimize.CommonsChunkPlugin({
            name: 'vendor',
            minChunks: module => {
                return (
                    module.context &&
                    module.context.indexOf('node_modules') !== -1
                );
            },
        }),
        new webpack.DefinePlugin({
            'process.env': {
                NODE_ENV: JSON.stringify('production'),
            },
        }),
    ],
    module: {
        loaders: [
            {
                test: /\.jsx?$/,
                loader: 'babel-loader',
                query: {
                    cacheDirectory: true,
                },
                exclude: [/node_modules/],
            },
            {
                use: ['style-loader', 'css-loader', 'sass-loader'],
                test: /\.scss$/,
            },
        ],
    },
};
