const fs = require('fs');
const path = require('path');
const handlebars = require('handlebars');

const componentName = 'Card';

const SRC_DIR = './templates/component/src';
const DEST_DIR = './templates/component/dest';

const outputDirectory = exists => {
    if (!exists) {
        fs.mkdirSync(outputDir);
    }
};

const files = [
    'Component.jsx',
    'Component.scss',
    'Component.spec.js',
    'index.js'
];

const transformFunc = data => {
    const dataString = data.toString('utf8');

    const template = handlebars.compile(dataString);

    const interpolation = template({
        Name: componentName,
    });

    return interpolation;
};


files.forEach(inputFile => {
    const input = fs.readFileSync(`${SRC_DIR}/${inputFile}`, 'utf8');
    const parsed = transformFunc(input);

    const extension = path.extname(inputFile);

    if (!fs.existsSync(DEST_DIR)) {
        fs.mkdirSync(DEST_DIR);
    }

    const outFile = inputFile !== 'index.js' ? `${process.cwd()}/${DEST_DIR}/${componentName}${extension}` : `${process.cwd()}/${DEST_DIR}/${inputFile}`

    console.log('writing!');

    fs.writeFileSync(
        outFile,
        parsed
    );
});
