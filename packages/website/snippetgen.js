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

    const name = packageFile['cmds:component'] || key;
    const status = packageFile['cmds:status'] || status;
    const menuName = packageFile['cmds:menuname'] || name;
    const shortdesc = packageFile['cmds:shortdesc'];
    const keywords = packageFile.keywords || [];
    const {category} = packageFile;
    const imports = packageFile['cmds:imports'] ? packageFile['cmds:imports'] || imports : null;
    const {version} = packageFile;
    // if any @cmds peer dependencies are declared, we'll include these in documentation
    const cssDependencies = packageFile.peerDependencies
        ? Object.keys(packageFile.peerDependencies).filter((dependency) => dependency.includes('@cmds'))
        : null;
    const folderName = key;
    const docPath = path.resolve(__dirname, '../../packages/', key, 'docs');
    const srcPath = path.resolve(__dirname, '../../packages/', key, 'src');
    const sources = path.join(docPath, 'sources.js');
    const customPropsFile = path.join(docPath, 'customProps.js');
    // what will happen if it doesn't find one
    
    const snippetsFile = path.join(docPath, 'snippetExample.js');

    const snippet = fs.existsSync(snippetsFile) && fs.statSync(snippetsFile).isFile();
   

    const requiredSources = require(sources);
    // sources come as an array, we'll map over what we have
    const docs = requiredSources.map((src) => {
        const {file, child, type, name: docName} = src;

        const snippetData = snippet ? require(snippetsFile) : [];

        const isChildComponent = !!child;

        const isTypeDefinition = type === 'definition';

        const currentChildComponents = requiredSources.filter((source) => {
            return source.child || source.type === 'child';
        }).map((source) => {
            return source.id;
        });

        const typeDefinitions = requiredSources.filter((source) => {
            return source.type === 'definition';
        }).map((source) => {
            return source.id;
        });

        return {
            name: isChildComponent || isTypeDefinition ? src.id : menuName,
            docName,
            category,
            snippetData,
        };
    });

    return docs;
});


const sortByName = (a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();

    if (nameA < nameB) {
        return -1;
    }
    if (nameA > nameB) {
        return 1;
    }
    return 0;
};

const groupBy = (key) => (arr) => {
    return arr.reduce((acc, curr) => {
        const keyVal = curr[key];

        const existsInObject = Boolean(acc[keyVal]);

        const result = {
            ...acc,
            [keyVal]: existsInObject ? [...acc[keyVal], curr] : [curr],
        };

        return result;
    }, {});
};

const flattenedPackages = [].concat
    .apply([], packages)
    .filter(Boolean)
    .sort(sortByName);

console.log(flattenedPackages);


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
