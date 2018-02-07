const path = require('path');
const autoprefixer = require('autoprefixer');

module.exports = {
    extendRule: {
        module: {
            rules: [
                {
                    loader: 'file-loader',
                    options: {
                        name: 'fonts/[name].[ext]',
                    },
                    test: /\.(ttf|eot|woff|woff2)$/,
                },
                {
                    include: path.resolve(__dirname, '../'),
                    test: /\.scss$/,
                    use: [
                        {
                            loader: 'style-loader',
                        },
                        {
                            loader: 'css-loader',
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
                },
            ],
        },
    },
};
