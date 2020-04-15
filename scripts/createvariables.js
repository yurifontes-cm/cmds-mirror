import fs from 'fs';
import path from 'path';

// eslint-disable-next-line
const cwd = process.cwd();

const variableInputPath = path.join(cwd, `./src/variables.js`);

const variableOutputPath = path.join(cwd, `./src/ComponentVariables.scss`);

import(variableInputPath).then(module => {

    const {variables} = module;

    const sassVariables = variables.reduce((acc, curr) => {
        const {id, value} = curr;

        return `${acc}${id}: ${value};\n`;
    }, `@import '@cmds/css-internal/index.scss';\n\n`);

    const createVariableFile = () => {
        fs.writeFileSync(variableOutputPath, sassVariables);
        console.log('Variables file created!');
    }

    createVariableFile();
 });


