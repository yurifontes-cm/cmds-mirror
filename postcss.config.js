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
                px(value, debug) {
                    if (isNaN(value)) {
                        console.log(chalk.red('Error: Broken px function call'));
                        console.log(chalk.red('Value: ', value));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return value + 'px';
                },
                toPx(value, debug) {
                    if (isNaN(value)) {
                        console.log(chalk.red('Error: Broken px function call'));
                        console.log(chalk.red('Value: ', value));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return value + 'px';
                },
                rem(value, debug) {
                    if (isNaN(value)) {
                        console.log(chalk.red('Error: Broken rem function call'));
                        console.log(chalk.red('Value: ', value));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return value / 16 + 'rem';
                },
                toRem(value, debug) {
                    if (isNaN(value)) {
                        console.log(chalk.red('Error: Broken rem function call'));
                        console.log(chalk.red('Value: ', value));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return value / 16 + 'rem';
                },
                em(value, debug) {
                    if (isNaN(value, debug)) {
                        console.log(chalk.red('Error: Broken em function call'));
                        console.log(chalk.red('Value: ', value));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return value / 16 + 'em';
                },
                toEm(value, debug) {
                    if (isNaN(value, debug)) {
                        console.log(chalk.red('Error: Broken em function call'));
                        console.log(chalk.red('Value: ', value));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return value / 16 + 'em';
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