const fs = require('fs');
const css = require('css');

const generateSnippet = ({name, prefix, body = [], description}) => {
    return {
        [`${name}`]: {
            prefix,
            description,
            body,
        },
    };
};

const createLibrarySnippets = () => {
    console.log(`Creating snippets from cmds.css in ./dist, please make sure you've built before you run this.`);

    const rawCSS = fs.readFileSync('./dist/cmds.css', 'utf8');

    const obj = css.parse(rawCSS);

    // potentially we could get a build that builds the css with comments, and have those comments
    // appear in the snippets as description. Future thought, just want to get it working for now.

    const {stylesheet} = obj;

    const {rules} = stylesheet;

    const approvedRules = rules
        .filter((rule) => {
            // only rules of type rule, and we don't want the root cmds variables
            return rule.type === 'rule' && !rule.selectors.includes(':root');
        })
        .map((rule) => {
            const {selectors} = rule;

            return selectors.map((selector) => {
                const rawSelector = selector.slice(1);

                if (rawSelector.includes('.')) {
                    const selectorSplit = selector.split('.');

                    const [lastSelector] = selectorSplit.slice(-1);

                    return `.${lastSelector}`;
                }

                return selector;
            });
        })
        .flat()
        .filter((rule) => {
            if (!rule.startsWith('.')) {
                return false;
            }

            const disallowedContentList = [`[`, `]`, ' ', '*', '>', ':'];

            return !disallowedContentList.some((listItem) => {
                return rule.includes(listItem);
            });
        });

    const createdSnippets = approvedRules.reduce((acc, curr) => {
        const rawValue = curr.slice(1);

        const snippetForStartString = generateSnippet({
            name: `className ${rawValue}`,
            prefix: [`className="${rawValue}"`, `"${rawValue}"`],
            description: 'CMDS Library class injected into className',
            body: [`"${rawValue}`],
        });

        const snippetForEndString = generateSnippet({
            name: rawValue,
            // get every character with " at the end
            prefix: [rawValue, ` ${rawValue}`, ' "', ' c', ' c"'],
            description: 'CMDS Library class',
            body: [` ${rawValue}`],
        });

        return {
            ...acc,
            ...snippetForStartString,
            ...snippetForEndString,
        };
    }, {});

    const targetFile = './cmds-csslibrary.code-snippets';
    const snippetString = JSON.stringify(createdSnippets, null, '\t');
    const snippetContents = `${snippetString}`;

    fs.writeFileSync(targetFile, snippetContents);
    console.log('Snippet created');
};

createLibrarySnippets();
