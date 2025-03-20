const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin')

const fontRule = {
    type: 'javascript/auto',
    use: [
        {
            loader: 'file-loader',
            options: {
                esModule: false,
                name: '[name].[ext]',
                outputPath: '/',
                publicPath: '/',
            },
        },
    ],

    test: /\.(otf|ttf|eot|woff|woff2)$/,
};

// images
const imageRule = {
    type: 'javascript/auto',
    use: [
        {
            loader: 'file-loader',
            options: {
                name: '[name].[ext]',
            },
        },
    ],
    test: /\.(png|jpg|jpeg|gif|ico|svg)$/,
};
// css
const cssRule = {
    test: /\.(scss|css)$/,
    use: [
        'css-hot-loader',
        MiniCssExtractPlugin.loader,
        {
            loader: 'css-loader',
            options: {
                modules: false,
                url: false,
              },
        },
        {
            loader: 'postcss-loader',
        },
    ],
};


module.exports = function() {


    return {
        devServer: {
            compress: true,
            disableHostCheck: true,
            host: '0.0.0.0',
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
            open: true,
            watchContentBase: false,
            stats: {
                assets: false,
                chunks: false,
                colors: false,
                errors: true,
                errorDetails: true,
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
        devtool: 'source-map',
        entry: ['react-hot-loader/patch', './src/index.jsx'],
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
                    use: 'raw-loader',
                },
                imageRule,
                fontRule,
                cssRule,
            ],
        },
    };
};
