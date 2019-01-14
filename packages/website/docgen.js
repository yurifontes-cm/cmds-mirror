const fs = require('fs');
const path = require('path');
const docGen = require('react-docgen');
const babel = require('babel-core');
const makeBabelOptions = require('babylon-options');

const babelParser = require('@babel/parser');

const packages = fs.readdirSync('..').map(key => {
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
    const menuName = packageFile['cmds:menuname'] || name;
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

    const docs = require(sources).map(src => {
        const {file} = src;

        const code = fs.readFileSync(file).toString();

        const transformed = babel.transform(code, {
            babelrc: false,
            parserOpts: makeBabelOptions({
                stage: 0,
                plugins: ['typescript', 'jsx']
            })
        }).code;

        // const transformed = babelParser.parse(code, {
        //     sourceType: 'module',
        //     plugins: ['typescript', 'jsx', 'classProperties']
        // });

        const changelogData = changelog ? fs.readFileSync(changelogFile).toString() : '';

        return Object.assign(docGen.parse(transformed), {
            name: menuName,
            cssDependencies,
            folderName,
            changelog,
            changelogData,
            version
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
