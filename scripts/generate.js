const fs = require('fs');
const fse = require('fs-extra');
const path = require('path');
const handlebars = require('handlebars');

const componentName = 'Card';

const SRC_DIR = './templates/component/src';
const DEST_DIR = './packages';

const srcFiles = [
    {
        file: 'Component.jsx',
    },
    {
        file: 'Component.scss',
    },
    {
        extension: '.spec.js',
        file: 'Component.spec.js',
    },
    {
        file: 'index.js',
    },
];

const setupFiles = ['package.json', 'index.js'];

const transformFunc = (data, case) => {
    const dataString = data.toString('utf8');

    const template = handlebars.compile(dataString);

    return interpolation = template({
        Name: case === 'lowercase' ? componentName.toLowerCase() : componentName,
    });
};

// Scaffold component files
srcFiles.forEach(inputFile => {
    const input = fs.readFileSync(`${SRC_DIR}/${inputFile.file}`, 'utf8');
    const parsed = transformFunc(input);

    const extension = inputFile.extension || path.extname(inputFile);

    const destination = `${DEST_DIR}/${componentName}/src`;

    fse.ensureDirSync(destination);

    const outFile =
        inputFile !== 'index.js'
            ? `${process.cwd()}/${destination}/${componentName}${extension}`
            : `${process.cwd()}/${destination}/${inputFile}`;

    fs.writeFileSync(outFile, parsed);
});

// create docs directory
fse.ensureDirSync(`${DEST_DIR}/${componentName}/docs`);

// create setup files
setupFiles.forEach(inputFile => {
    const input = fs.readFileSync(`./templates/component/${inputFile}`, 'utf8');
    const parsed = transformFunc(input, 'lowercase');
    const destination = `${DEST_DIR}/${componentName}`;
    fse.ensureDirSync(destination);
    const outFile = `${process.cwd()}/${destination}/${inputFile}`;
    fs.writeFileSync(outFile, parsed);
});
