const fs = require('fs');
const path = require('path');
const docGen = require('react-docgen');
const babel = require('babel-core');
const makeBabelOptions = require('babylon-options');
// const packages = [{ name: 'button' }];

const packages = fs.readdirSync('..').map(key => {
    // If not dir or if dir has no package.json, leave
    if (!fs.statSync(path.resolve('..', key)).isDirectory()) return false;
    let package;
    try {
        package = require(path.resolve('..', key, 'package.json'));
    } catch (e) {
        return false;
    }
    if (!package['cmds:component']) return false;

    const name = package['cmds:component'] || key;
    const docPath = path.resolve(__dirname, '../../packages/', key, 'docs');
    const sources = path.join(docPath, 'sources.js');
    const exampleFile = path.join(docPath, 'examples.js');
    const example = fs.statSync(exampleFile).isFile();

    const docs = require(sources).map(src => {
        const { file, name } = src;
        const code = fs.readFileSync(file).toString();
        const transformed = babel.transform(code, {
            babelrc: false,
            parserOpts: makeBabelOptions({
                stage: 3,
                plugins: ['jsx'],
            }),
        }).code;
        return Object.assign(docGen.parse(transformed), { name }, { example });
    });

    const dist = 'dist';
    if (!fs.existsSync(dist)) {
        fs.mkdirSync(dist);
    }
    fs.writeFileSync(
        path.resolve('src', 'docs.js'),
        `const docs = ${JSON.stringify(docs)}; module.exports = { docs };`,
        'utf8'
    );
    console.log('Docs generated!');
});
