const path = require('path');
const autoprefixer = require('autoprefixer');

module.exports = {
    extendRule: {
        module: {
            resolve: {
                extensions: ['.js', '.jsx', '.tsx', '.ts', '.mjs']
            },
            rules: [
                {
                    test: /\.(t|j)sx?$/,
                    use: [
                        {
                            loader: 'babel-loader',
                            query: {
                                cacheDirectory: true
                            }
                        }
                    ]
                },
                {
                    loader: 'file-loader',
                    options: {
                        name: 'fonts/[name].[ext]'
                    },
                    test: /\.(ttf|eot|woff|woff2)$/
                },
                {
                    loader: 'url-loader?limit=2097152', // 2MB file limit
                    test: /\.(gif|png|jpg)$/
                },
                {
                    include: path.resolve(__dirname, '../'),
                    test: /\.scss$/,
                    use: [
                        {
                            loader: 'style-loader'
                        },
                        {
                            loader: 'css-loader'
                        },
                        {
                            loader: 'postcss-loader',
                            options: {
                                plugins() {
                                    return [
                                        autoprefixer({
                                            flexbox: 'no-2009',
                                            grid: false
                                        })
                                    ];
                                }
                            }
                        },
                        {
                            loader: 'sass-loader'
                        }
                    ]
                }
            ]
        }
    }
};
