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
                rem(pixel, debug) {
                    if (isNaN(pixel)) {
                        console.log(chalk.red(pixel));
                        console.log(chalk.red('Error: Broken rem function call'));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return pixel / 16 + 'rem';
                },
                px(pixel, debug) {
                    if (isNaN(pixel)) {
                        console.log(chalk.red(pixel));
                        console.log(chalk.red('Error: Broken px function call'));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return pixel + 'px';
                },
                em(pixel, debug) {
                    if (isNaN(pixel)) {
                        console.log(chalk.red(pixel));
                        console.log(chalk.red('Error: Broken em function call'));
                        console.log(chalk.red('Debug: ', debug));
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
    ],
};