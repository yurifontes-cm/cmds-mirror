const webpack = require('webpack');
const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const getIfUtils = (env) => {
    const isProd = env && typeof env === 'object' && env.production === true;
    return {
        ifProd: (then, otherwise) => (isProd ? then : otherwise),
        ifNotProd: (then, otherwise) => (!isProd ? then : otherwise),
        ifDev: (then, otherwise) => (!isProd ? then : otherwise),
    };
};
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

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
                    test: /\.scss$/,
                    use: [
                        MiniCssExtractPlugin.loader,
                        'css-loader',
                        'postcss-loader',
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
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: `${process.cwd()}/**/**/**/*.scss`,
                        to: path.join(process.cwd(), 'dist'),
                        globOptions: {dot: true},
                        noErrorOnMissing: true,
                    },
                    {
                        from: `${process.cwd()}/src/grid.scss`,
                        to: 'grid.scss',
                        globOptions: {dot: true},
                        noErrorOnMissing: true,
                    },
                    {
                        from: `${process.cwd()}/cmds-csslibrary.code-snippets`,
                        to: 'cmds-csslibrary.code-snippets',
                        globOptions: {dot: true},
                        noErrorOnMissing: true,
                    },
                ],
            }),
            new MiniCssExtractPlugin({
                filename: `cmds.css`,
            }),

            new webpack.DefinePlugin({
                'process.env.NODE_ENV': JSON.stringify('production'),
            }),
        ],
    };
};
