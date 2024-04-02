const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');
const CssoWebpackPlugin = require('csso-webpack-plugin').default;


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
        entry: './src/index.js',
        mode: 'production',
        output: {
            chunkFilename: '[name].bundle.js',
            filename: '[name].js',
            path: path.resolve(__dirname, 'dist'),
        },
        stats: {
            children: true,
        },

        plugins: [
            new NodePolyfillPlugin(),
            new CssoWebpackPlugin(),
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
