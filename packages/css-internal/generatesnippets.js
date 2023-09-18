import fs from 'fs';
import {globalTokens as rawGlobaltokens} from './globaltokens-build';

const globalTokens = rawGlobaltokens;

const generateProp = ({name, id, value}) => {
  return `"${name}": {
          "prefix": "--cmds-g",
          "scope": "scss",
          "description: "${value}",
          "body": ["${id}"],
      },`;
}

const createSnippetsFile = () => {
    const targetFile = './cmds-custom-props.code-snippets';

    const tokenMap = globalTokens.reduce((acc, curr) => {
        const {id, actualvalue, displayProperty} = curr;

        if (actualvalue === '') {
            return acc;
        }

        const customPropId = `--${id.slice(1)}`;

        const generatedSnippetCode = generateProp({name: customPropId, id: customPropId, value: actualvalue});

        return {
            ...acc,
            ...generatedSnippetCode,
        }
    }, {});

    const tokenMapString = JSON.stringify(tokenMap, null, '\t');

    const tokenFileString = `{${tokenMapString}}`;

    fs.writeFileSync(targetFile, tokenFileString);
    console.log('Snippets file created');

}

createSnippetsFile();

