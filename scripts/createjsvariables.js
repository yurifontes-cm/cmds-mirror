import fs from 'fs';
import path from 'path';

// eslint-disable-next-line
const cwd = process.cwd();

const variableInputPath = path.join(cwd, `./src/ComponentVariables.scss`);

const variableOutputPath = path.join(cwd,  `./src/variables.js`);

const convertSassToJs = (sass) => {
    const dataString = sass.toString('utf8');
    const newJson = dataString.split('\n').reduce((acc, curr) => {
        if (!curr.includes(':')) {
            return acc;
        }
        const [key, value] = curr.split(':');

        const valueParsed = value.trim().replace(';', '');

        // trim both
        // strip semi colon

        return [
            ...acc,
            {
                [key.trim()]: valueParsed,
            }
        ];
    }, []);
    return newJson;
}

// // input stream
// const input = fs.createReadStream(variableInputPath);

const input = fs.readFileSync(variableInputPath, 'utf8');

const inputConverted = convertSassToJs(input);

console.log('inputConverted: ', inputConverted);

const createJSVariableFile = () => {
    fs.writeFileSync(variableOutputPath, inputConverted);
     console.log('Variables JS file created!');
}

createJSVariableFile();


// // output stream
// const output = fs.createWriteStream(variableOutputPath);


