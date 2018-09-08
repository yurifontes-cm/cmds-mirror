const fs = require('fs');
const fse = require('fs-extra');
const path = require('path');
const handlebars = require('handlebars');
const minimist = require('minimist');
const chalk = require('chalk');
const shell = require('shelljs');

const SRC_DIR = './templates/component/src';
const DOCS_DIR = './templates/component/docs';
const DEST_DIR = './packages';

const argv = minimist(process.argv.slice(2), {
    alias: {
        c: 'componentName',
    },
    default: {
        c: 'sample',
    },
});

const {componentName} = argv;

const convertCase = str =>
    str
        .split('-')
        .map(word => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
        .join('');

const formattedComponentName = convertCase(componentName);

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

const docFiles = ['CHANGELOG.md', 'sources.js'];

const websiteFiles = ['examples.js'];

const setupFiles = ['package.json'];

const transformFunc = (data, stringCase) => {
    const dataString = data.toString('utf8');

    const template = handlebars.compile(dataString);

    return (interpolation = template({
        Name: stringCase === 'lowercase' ? formattedComponentName.toLowerCase() : formattedComponentName,
        KebabName: componentName,
        PascalName: formattedComponentName,
    }));
};

const copyStories = () => {
    const input = fs.readFileSync('./templates/storybook/stories/index.js', 'utf8');
    const parsed = transformFunc(input);
    const destination = `${DEST_DIR}/${componentName.toLowerCase()}/stories`;

    fse.ensureDirSync(destination);
    const outFile = `${process.cwd()}/${destination}/index.js`;

    fs.writeFileSync(outFile, parsed);
};

// Scaffold component files
srcFiles.forEach(inputFile => {
    const input = fs.readFileSync(`${SRC_DIR}/${inputFile.file}`, 'utf8');
    const parsed = transformFunc(input);

    const extension = inputFile.extension || path.extname(inputFile.file);

    const destination = `${DEST_DIR}/${componentName.toLowerCase()}/src`;

    fse.ensureDirSync(destination);

    const outFile =
        inputFile.file !== 'index.js' ?
            `${process.cwd()}/${destination}/${formattedComponentName}${extension}` :
            `${process.cwd()}/${destination}/${inputFile.file}`;

    fs.writeFileSync(outFile, parsed);
});

// // create docs directory
fse.ensureDirSync(`${DEST_DIR}/${componentName.toLowerCase()}/docs`);
docFiles.forEach(file => {
    const input = fs.readFileSync(`${DOCS_DIR}/${file}`, 'utf8');
    const parsed = transformFunc(input);

    const outFile = `${process.cwd()}/packages/${componentName.toLowerCase()}/docs/${file}`;

    fs.writeFileSync(outFile, parsed);
});

websiteFiles.forEach(file => {
    const input = fs.readFileSync(`${DOCS_DIR}/${file}`, 'utf8');
    const parsed = transformFunc(input);

    const outFile = `${process.cwd()}/packages/website/src/components/Examples/${formattedComponentName}Examples.js`;
    fs.writeFileSync(outFile, parsed);
})

// create setup files
setupFiles.forEach(inputFile => {
    const input = fs.readFileSync(`./templates/component/${inputFile}`, 'utf8');
    const parsed = transformFunc(input, 'lowercase');
    const destination = `${DEST_DIR}/${componentName.toLowerCase()}`;

    fse.ensureDirSync(destination);
    const outFile = `${process.cwd()}/${destination}/${inputFile}`;

    fs.writeFileSync(outFile, parsed);
});

console.log(chalk.blue(`New component: ${formattedComponentName} created. Setting up storybook...`));

// Copy storybook config
shell.cp('-R', './templates/storybook/config/', `${DEST_DIR}/${componentName.toLowerCase()}/config`);
shell.mv(`${DEST_DIR}/${componentName.toLowerCase()}/config`, `${DEST_DIR}/${componentName.toLowerCase()}/.storybook`);

copyStories();

shell.cp('-R', './templates/storybook/stories/stories.scss', `${DEST_DIR}/${componentName.toLowerCase()}/stories`);

// Copy npm RC
shell.cp('-R', './templates/npmrc/npmrc.txt', `${DEST_DIR}/${componentName.toLowerCase()}/.npmrc`);

console.log(chalk.blue('Storybook setup complete. Installing packages...'));

// install npm modules
shell.cd(`${DEST_DIR}/${componentName.toLowerCase()}`);

shell.exec('npm install', {async: true});
