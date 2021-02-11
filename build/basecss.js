const webpack = require('webpack');
const path = require('path');
const package = require(path.join(process.cwd(), 'package.json'));
const {getIfUtils, removeEmpty} = require('webpack-config-utils');
const autoprefixer = require('autoprefixer');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssoWebpackPlugin = require('csso-webpack-plugin').default;
const precss = require('precss');
const postcssImport = require('postcss-import');
const postcssFunction = require('postcss-functions');
const postcssVars = require('postcss-advanced-variables');
const postcssRgba = require('postcss-hexrgba');
const chalk = require('chalk');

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

        mode: 'production',

        module: {
            rules: [
                {
                    test: /\.(ttf|eot|woff|woff2)$/,
                    loader: 'file-loader',
                    options: {
                        name: 'fonts/[name].[ext]',
                    },
                },
                {
                    test: /\.(j|t)sx?$/,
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
                    test: /\.scss$/,
                    use: [
                        'css-hot-loader',
                        MiniCssExtractPlugin.loader,
                        {
                            loader: 'css-loader',
                        },
                        {
                            loader: 'postcss-loader',
                            options: {
                                ident: 'postcss',
                                parser: 'postcss-scss',
                                plugins: () => {
                                    return [
                                        postcssImport({}),
                                        postcssVars(),
                                        postcssRgba(),
                                        postcssFunction({
                                            functions: {
                                                rem(pixel) {
                                                    if (isNaN(pixel)) {
                                                        console.log(chalk.red('Error: Broken rem function call'));
                                                        process.exit(1);
                                                    }
                                                    return pixel / 16 + 'rem';
                                                },
                                                em(pixel) {
                                                    if (isNaN(pixel)) {
                                                        console.log(chalk.red('Error: Broken em function call'));
                                                        process.exit(1);
                                                    }
                                                    return pixel / 16 + 'em';
                                                },
                                            },
                                        }),
                                        precss(),
                                        autoprefixer({
                                            flexbox: 'no-2009',
                                            grid: false,
                                        }),
                                    ];
                                },
                            },
                        },
                    ],
                },
            ],
        },

        externals: {
            react: 'react',
            'react-dom': 'react-dom',
        },

        resolve: {
            extensions: ['.js', '.mjs', '.jsx', '.ts', '.tsx'],
            mainFields: ['main', 'webpack:entry'],
        },

        output: {
            filename: 'index.js',
            libraryTarget: 'commonjs',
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
                {
                    from: {
                        glob: `${process.cwd()}/src/grid.scss`,
                        dot: true,
                    },
                    to: 'grid.scss',
                },
            ]),
            new MiniCssExtractPlugin({
                filename: `cmds.css`,
            }),
            new CssoWebpackPlugin(),

            new webpack.DefinePlugin({
                'process.env': {
                    NODE_ENV: '"production"',
                },
            }),
        ],
    };
};
