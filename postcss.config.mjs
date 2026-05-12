import chalk from 'chalk';
import autoprefixer from 'autoprefixer';
import precss from 'precss';
import postcssImport from 'postcss-import';
import postcssFunction from 'postcss-functions';
import postcssVars from 'postcss-advanced-variables';
import postcssRgba from 'postcss-hexrgba';

export default {
    ident: 'postcss',
    parser: 'postcss-scss',
    plugins: [
        postcssImport({}),
        postcssVars(),
        postcssRgba(),
        postcssFunction({
            functions: {
                toPx(value, debug) {
                    if (isNaN(value)) {
                        console.log(chalk.red('Error: Broken px function call'));
                        console.log(chalk.red('Value: ', value));
                        console.log(chalk.red('Debug: ', debug));
                        process.exit(1);
                    }
                    return value + 'px';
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
