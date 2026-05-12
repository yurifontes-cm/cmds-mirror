const webpack = require('webpack');
const path = require('path');
const autoprefixer = require('autoprefixer');

const getIfUtils = (env) => {
    const isProd = env && typeof env === 'object' && env.production === true;
    return {
        ifProd: (then, otherwise) => (isProd ? then : otherwise),
        ifNotProd: (then, otherwise) => (!isProd ? then : otherwise),
        ifDev: (then, otherwise) => (!isProd ? then : otherwise),
    };
};
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const precss = require('precss');
const postcssImport = require('postcss-import');
const postcssFunction = require('postcss-functions');
const postcssVars = require('postcss-advanced-variables');

// Lightweight ANSI red helper so this CJS webpack config doesn't pull in
// chalk 5 (ESM-only). Used only for postcss-function error output.
const red = (s) => `\x1b[31m${s}\x1b[0m`;

const paths = {
    dist: path.join(process.cwd(), 'dist'),
};

module.exports = function(env = 'dev') {
    const {ifProd, ifNotProd, ifDev} = getIfUtils(env);

    return {
        entry: './src/index',

        devtool: false,

        mode: 'production',

        module: {
            rules: [
                {
                    test: /\.(ttf|eot|woff|woff2)$/,
                    type: 'asset/resource',
                    generator: {
                        filename: 'fonts/[name][ext]',
                    },
                },
                {
                    test: /\.(j|t)sx?$/,
                    use: [
                        {
                            loader: 'babel-loader',
                            options: {
                                cacheDirectory: true,
                            },
                        },
                    ],
                },
                {
                    test: /\.(s|p)css$/,
                    use: [
                        MiniCssExtractPlugin.loader,
                        'css-loader',
                        {
                            loader: 'postcss-loader',
                            options: {
                                postcssOptions: {
                                    parser: 'postcss-scss',
                                    plugins: [
                                        postcssImport({}),
                                        postcssVars(),
                                        postcssFunction({
                                            functions: {
                                                // all rems and ems will be converted to px here
                                                rem(pixel) {
                                                    if (isNaN(pixel)) {
                                                        console.log(red('Error: Broken rem function call'));
                                                        process.exit(1);
                                                    }
                                                    return pixel + 'px';
                                                },
                                                em(pixel) {
                                                    if (isNaN(pixel)) {
                                                        console.log(red('Error: Broken em function call'));
                                                        process.exit(1);
                                                    }
                                                    return pixel + 'px';
                                                },
                                            },
                                        }),
                                        precss(),
                                        autoprefixer({
                                            flexbox: 'no-2009',
                                            grid: false,
                                        }),
                                    ],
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
            library: {type: 'commonjs'},
            path: paths.dist,
        },

        plugins: [
            new MiniCssExtractPlugin({
                filename: `cmds-pixels.css`,
            }),

            new webpack.DefinePlugin({
                'process.env.NODE_ENV': JSON.stringify('production'),
            }),
        ],
    };
};
