const path = require('path');

module.exports = {
    extendRule: {
        module: {
            rules: [
                {
                    test: /\.scss$/,
                    loaders: ['style-loader', 'css-loader', 'sass-loader'],
                    include: path.resolve(__dirname, '../'),
                },
            ],
        },
    },
};
