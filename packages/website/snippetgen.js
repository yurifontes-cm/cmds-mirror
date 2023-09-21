const fs = require('fs');
const path = require('path');

// eslint-disable-next-line max-statements
const packages = fs.readdirSync('..').map((key) => {
    // console.log('Generating doc for:', key);
    // If not dir or if dir has no package.json, leave
    if (!fs.statSync(path.resolve('..', key)).isDirectory()) {
        return false;
    }

    let packageFile = {};

    try {
        packageFile = require(path.resolve('..', key, 'package.json'));
    } catch (e) {
        return false;
    }
    if (!packageFile['cmds:component']) {
        return false;
    }

    const docPath = path.resolve(__dirname, '../../packages/', key, 'docs');
    const sources = path.join(docPath, 'sources.js');
    // what will happen if it doesn't find one

    const snippetsFile = path.join(docPath, 'snippetExample.js');

    const snippet = fs.existsSync(snippetsFile) && fs.statSync(snippetsFile).isFile();

    const requiredSources = require(sources);

    const docs = requiredSources.reduce((acc, curr) => {
        const {child} = curr;

        if (child) {
            return acc;
        }
        const snippetData = snippet ? require(snippetsFile) : [];

        return [...acc, ...snippetData];
    }, []);

    return docs;
});


const flattenedPackages = [].concat
    .apply([], packages)
    .filter(Boolean);

const snippetMap = flattenedPackages.map((snip) => {
    const {name, snippet: snippetString} = snip;

    return {
        [`${name}`]: {
            prefix: `cmds:${name.toLowerCase()}`,
            scope: 'typescriptreact',
            body: snippetString.split(/\r?\n/),
        },
    }
});


const snippetObject = snippetMap.reduce((acc, curr) => {
    return {
        ...acc,
        ...curr,
    }
}, {})

fs.writeFileSync(
    path.resolve('public/', 'cmds-examples.code-snippets'),
    `${JSON.stringify(snippetObject)}`,
    'utf8'
);

console.log('Snippets generated!');
