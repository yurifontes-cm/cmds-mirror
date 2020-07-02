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

        return [
            ...acc,
            {
                id: key.trim(),
                value: valueParsed,
            }
        ];
    }, []);
    return newJson;
}

const input = fs.readFileSync(variableInputPath, 'utf8');

const inputConverted = convertSassToJs(input);

console.log('inputConverted: ', inputConverted);

const createJSVariableFile = () => {

    const preparedFile = `
const categories = {
	color: 'Color',
	type: 'Typography',
	size: 'Size',
	spacing: 'Spacing',
	border: 'Border',
	shadow: 'Shadow',
	layer: 'Layers',
	motion: 'Motion',
}
    
const variables = ${JSON.stringify(inputConverted, null, '\t')};
    
export {variables};`;
    fs.writeFileSync(variableOutputPath, preparedFile);
     console.log('Variables JS file created!');
}

createJSVariableFile();

