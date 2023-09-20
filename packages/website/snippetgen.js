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
        const snippetData = snippet ? require(snippetsFile) : [];

        return [...acc, ...snippetData];
    }, []);

    return docs;
});


const flattenedPackages = [].concat
    .apply([], packages)
    .filter(Boolean);

// console.log(flattenedPackages);

const snippetMap = flattenedPackages.map((snip) => {
    const {name, snippet: snippetString} = snip;

    return {
        [`${name}`]: {
            prefix: `cmds:${name}`,
            scope: 'typescriptreact',
            body: snippetString.split(/\r?\n/),
        },
    }
});

/**
 * "LayoutComponent": {
		"prefix": "lay",
		"scope": "typescriptreact",
		"body": [
			"import React, {PropsWithChildren} from 'react';",
			"import './${1}.scss';",
			"",
			"interface ${1:Name}Props {",
			"}",
			"",
			"const ${1:} = ({children}: PropsWithChildren<${1:}Props>) => {",
			"    return (",
			"      <div className=\"c-${2:name}\">{children}</div>",
			"    );",
			"}",
			"",
			"export {${1:}};",
			""
		],
		"description": "Create a React Component with typescript."
	},
 */


// fs.writeFileSync(
//     path.resolve('src/data', 'customPropsData.js'),
//     `export const customPropsData = ${JSON.stringify(allCustomProperties)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'globalThemeData.js'),
//     `export const globalThemeData = ${JSON.stringify(docsThemingGlobal)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'docsCustomPropsByName.js'),
//     `export const docsCustomPropsByName = ${JSON.stringify(docsCustomPropsByName)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'docsVariablesByName.js'),
//     `export const docsVariablesByName = ${JSON.stringify(docsVariablesByName)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'docsThemingByName.js'),
//     `export const docsThemingByName = ${JSON.stringify(docsThemingByName)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'docsQaHooksByName.js'),
//     `export const docsQaHooksByName = ${JSON.stringify(docsQaHooksByName)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'browseComponentsData.js'),
//     `export const browseComponentsData = ${JSON.stringify(browseComponentsData)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'browseComponentsByCategory.js'),
//     `export const browseComponentsByCategory = ${JSON.stringify(browseComponentsByCategory)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'navigationData.js'),
//     `export const navigationData = ${JSON.stringify(navigationData)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'categories.js'),
//     `export const categories = ${JSON.stringify(categories)};`,
//     'utf8'
// );

// fs.writeFileSync(
//     path.resolve('src/data', 'folderNameByCategory.js'),
//     `export const folderNameByCategory = ${JSON.stringify(folderNameByCategory)};`,
//     'utf8'
// );

// fs.writeFileSync(path.resolve('src/data', 'docs.js'), `export const docs = ${JSON.stringify(docs)};`, 'utf8');

// fs.writeFileSync(
//     path.resolve('src/data', 'docsByName.js'),
//     `export const docsByName = ${JSON.stringify(docsByName)};`,
//     'utf8'
// );

console.log('Snippets generated!');
