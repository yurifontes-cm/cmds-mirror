const fs = require('fs');
const path = require('path');
const docGen = require('react-docgen');
const generate = require('@babel/generator').default;
const traverse = require('@babel/traverse').default;

const babelParser = require('@babel/parser');

// const stripTypescript = (code) => {
//     const transformed = babelParser.parse(code,{
//         sourceType: 'module',
//         plugins: ['typescript','jsx','classProperties']
//     });

//     traverse(transformed,{
//         TSInterfaceDeclaration(pathname) {
//             pathname.remove();
//         },
//         TSTypeAliasDeclaration(pathname) {
//             pathname.remove();
//         },
//         TSTypeAnnotation(pathname) {
//             pathname.remove();
//         }
//     });

//     return generate(transformed).code;
// }

// eslint-disable-next-line max-statements
const packages = fs.readdirSync('..').map(key => {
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
    const qaHook = packageFile['cmds:qahook'] || '';
    const shortdesc = packageFile['cmds:shortdesc'];
    const keywords = packageFile['keywords'] || [];
    const {category} = packageFile;
    const imports = packageFile['cmds:imports'] ? (packageFile['cmds:imports'] || imports) : null;
    const childComponents = packageFile['cmds:childcomponents'] || null;
    const {version} = packageFile;
    // if any @cmds peer dependencies are declared, we'll include these in documentation
    const cssDependencies = packageFile.peerDependencies
        ? Object.keys(packageFile.peerDependencies).filter(dependency => dependency.includes('@cmds'))
        : null;
    const folderName = key;
    const docPath = path.resolve(__dirname, '../../packages/', key, 'docs');
    const sources = path.join(docPath, 'sources.js');
    const changelogFile = path.join(docPath, 'CHANGELOG.md');
    const changelog = fs.existsSync(changelogFile) && fs.statSync(changelogFile).isFile();

    // sources come as an array, we'll map over what we have
    const docs = require(sources).map(src => {
        const {file} = src;

        // read in the code as a string
        const code = fs.readFileSync(file).toString();

        const changelogData = changelog ? fs.readFileSync(changelogFile).toString() : '';

        // const gen = docGen.parse(stripTypescript(code));

        const gen = docGen.parse(code);

        const isChildComponent = !!src.child;

        // console.log('what is gen: ', gen);


        return Object.assign(gen, {
            name: isChildComponent ? src.id : menuName,
            category,
            isChildComponent,
            childComponents,
            shortdesc,
            cssDependencies,
            folderName,
            imports,
            changelog,
            changelogData,
            status,
            version,
            qaHook,
            keywords
        });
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

const flattenedPackages = [].concat
    .apply([], packages)
    .filter(Boolean)
    .sort(sortByName);

fs.writeFileSync(path.resolve('src', 'docs.js'), `const docs = ${JSON.stringify(flattenedPackages)}; module.exports = { docs };`, 'utf8');
console.log('Docs generated!');
