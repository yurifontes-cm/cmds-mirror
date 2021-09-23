const autoprefixer = require('autoprefixer');
const precss = require('precss');
const postcssImport = require('postcss-import');
const postcssFunction = require('postcss-functions');
const postcssVars = require('postcss-advanced-variables');
const postcssRgba = require('postcss-hexrgba');
const chalk = require('chalk');

module.exports = {
    ident: 'postcss',
    parser: 'postcss-scss',
    plugins: [
        postcssImport({}),
        postcssVars(),
        postcssRgba(),
        postcssFunction({
            functions: {
                /** all rems and ems will be converted to px here */
                rem(pixel) {
                    if (isNaN(pixel)) {
                        console.log(chalk.red('Error: Broken rem function call'));
                        process.exit(1);
                    }
                    return pixel + 'px';
                },
                em(pixel) {
                    if (isNaN(pixel)) {
                        console.log(chalk.red('Error: Broken em function call'));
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
};
