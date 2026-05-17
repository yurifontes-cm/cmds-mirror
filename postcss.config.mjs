import chalk from 'chalk';
import autoprefixer from 'autoprefixer';
import postcssImport from 'postcss-import';
import postcssVars from 'postcss-advanced-variables';

// Inline replacement for postcss-functions — registers CSS functions toPx/toRem/toEm.
const customFunctions = (functions) => {
    const pattern = new RegExp(`\\b(${Object.keys(functions).join('|')})\\(([^()]*)\\)`, 'g');
    const replace = (input) =>
        input.replace(pattern, (_, name, argStr) => {
            const args = argStr.split(',').map((s) => s.trim());
            return String(functions[name](...args));
        });
    return {
        postcssPlugin: 'custom-functions',
        Declaration(decl) {
            decl.value = replace(decl.value);
        },
        // Also resolve in @media/@supports params, e.g. `@media (min-width: toRem(1024))`.
        AtRule(atRule) {
            if (atRule.params) atRule.params = replace(atRule.params);
        },
    };
};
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

// Short-name aliases. Some published @cmds/*/dist/component.css files were
// emitted before the rename to toPx/toRem/toEm and still contain literal
// px(N)/rem(N)/em(N) calls. Keep them resolvable until those packages are
// rebuilt and republished.
cssFunctions.px = cssFunctions.toPx;
cssFunctions.rem = cssFunctions.toRem;
cssFunctions.em = cssFunctions.toEm;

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
