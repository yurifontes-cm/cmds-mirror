const webpack = require('webpack');
const path = require('path');
const package = require(path.join(process.cwd(), 'package.json'));
const ExtractTextWebpackPlugin = require('extract-text-webpack-plugin');
const {getIfUtils, removeEmpty} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');
const {BundleAnalyzerPlugin} = require('webpack-bundle-analyzer');

const paths = {
    dist: path.join(process.cwd(), 'dist'),
    src: path.join(process.cwd(), 'src'),
    modules: path.join(process.cwd(), 'node_modules'),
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
                    include: [
                        paths.src, 
                        `${paths.modules}/@cm-utils`,
                        `${paths.modules}/@cmds`
                    ],
                },
                {
                    test: /\.(ttf|eot|woff|woff2)$/,
                    loader: 'file-loader',
                    options: {
                        name: 'fonts/[name].[ext]',
                    },
                },
                {
                    loader: 'url-loader?limit=2097152', //2MB file limit
                    test: /\.(gif|png|jpg)$/,
                },
                {
                    test: /\.s?css$/,
                    loader: ExtractTextWebpackPlugin.extract({
                        fallback: 'style-loader',
                        use: [
                            {
                                loader: 'css-loader',
                                options: {
                                    minimize: true,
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
            moment: 'moment',
            // add internally required dependencies
            // to reduce file size
            '@cmds/button': '@cmds/button',
            '@cmds/form-hint': '@cmds/form-hint',
            '@cmds/divider': '@cmds/divider',
            '@cmds/status-badge': '@cmds/status-badge',
            '@cmds/icon': '@cmds/icon',
            '@cmds/input': '@cmds/input',
            '@cmds/select': '@cmds/select',
            '@cmds/tooltip': '@cmds/tooltip',
        },

        resolve: {
            extensions: ['.js', '.jsx'],
            mainFields: ['main', 'webpack:entry'],
        },

        output: {
            filename: 'index.js',
            libraryTarget: 'umd',
            path: paths.dist,
            pathinfo: false,
        },

        plugins: [
            ifDev(
                new BundleAnalyzerPlugin({
                    analyzerMode: 'static',
                    logLevel: 'silent',
                    openAnalyzer: false,
                    reportFilename: 'js-bundle.html',
                })
            ),
            new ExtractTextWebpackPlugin({
                filename: 'component.css',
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
                comments: false,
                compress: {
                    warnings: false,
                },
            }),
            new webpack.optimize.ModuleConcatenationPlugin(),
        ],
    };
};
