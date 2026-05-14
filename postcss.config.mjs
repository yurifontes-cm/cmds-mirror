import chalk from 'chalk';
import autoprefixer from 'autoprefixer';
import postcssImport from 'postcss-import';
import postcssVars from 'postcss-advanced-variables';

// Inline replacement for postcss-functions — registers CSS functions toPx/toRem/toEm.
const customFunctions = (functions) => ({
    postcssPlugin: 'custom-functions',
    Declaration(decl) {
        const pattern = new RegExp(`\\b(${Object.keys(functions).join('|')})\\(([^()]*)\\)`, 'g');
        decl.value = decl.value.replace(pattern, (_, name, argStr) => {
            const args = argStr.split(',').map((s) => s.trim());
            return String(functions[name](...args));
        });
    },
});
customFunctions.postcss = true;

const discardCharset = () => ({
    postcssPlugin: 'discard-charset',
    AtRule: {
        charset: (atRule) => atRule.remove(),
    },
});
discardCharset.postcss = true;

const cssFunctions = {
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
        if (isNaN(value)) {
            console.log(chalk.red('Error: Broken em function call'));
            console.log(chalk.red('Value: ', value));
            console.log(chalk.red('Debug: ', debug));
            process.exit(1);
        }
        return value / 16 + 'em';
    },
};

export default {
    ident: 'postcss',
    parser: 'postcss-scss',
    plugins: [
        postcssImport({
            plugins: [discardCharset()],
        }),
        postcssVars(),
        customFunctions(cssFunctions),
        autoprefixer({
            flexbox: 'no-2009',
            grid: false,
        }),
    ],
};
