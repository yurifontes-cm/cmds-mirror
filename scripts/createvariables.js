import fs from 'fs';
import path from 'path';

// eslint-disable-next-line
const cwd = process.cwd();

const variableInputPath = path.resolve(cwd, `./src/variables.js`);

const variableOutputPath = path.join(cwd, `./src/ComponentVariables.scss`);

const documentedVariableOutputPath = path.join(cwd, `./src/DocumentedVariables.scss`);

const variables = require(variableInputPath);

const sassVariables = variables.reduce((acc, curr) => {
    const {id, value} = curr;

    return `${acc}${id}: ${value};\n`;
}, ``);

const sassFileStart = `@import '@cmds/css-internal/index.scss';\n\n`;

const cssCustomProperties = variables.reduce((acc, curr) => {
    const {id, value} = curr;

    // drop the dollar from the id

    const idWithoutDollar = id.slice(1);

    return `${acc}--${idWithoutDollar}: ${value};\n`;
}, ``);

const customPropertySection = variables.length > 0 ? `:root {\n
${cssCustomProperties}
}` : '';

const documentedFileOutput = `${sassFileStart}\n${customPropertySection}`;

const fileOutput = `${sassFileStart}${sassVariables}\n${customPropertySection}`;

const createVariableFile = () => {
    fs.writeFileSync(variableOutputPath, fileOutput);
    console.log('Variables file created!');
}

const createDocumentedVariableFile = () => {
    fs.writeFileSync(documentedVariableOutputPath, documentedFileOutput);
    console.log('Custom properties documentation file created!');
}

createVariableFile();
createDocumentedVariableFile();

