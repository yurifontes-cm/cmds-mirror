import fs from 'fs';
import {globalTokens as rawGlobaltokens} from './globaltokens-build';

const globalTokens = rawGlobaltokens;

const generateProp = ({name, id, value}) => {
    // grab the id and split by `-` to get the prefix

    const prefix = name.split('-');

    return {
        [`${name}`]: {
            prefix: `--${name}`,
            scope: 'scss',
            description: `Global custom property interface. Default value ${value}`,
            body: [`${id}`],
        },
    };
};

const createSnippetsFile = () => {
    const targetFile = './cmds-custom-props.code-snippets';

    const tokenMap = globalTokens.reduce((acc, curr) => {
        const {id, actualvalue} = curr;

        if (actualvalue === '') {
            return acc;
        }

        const rawId = id.slice(1);

        const customPropId = `--${rawId}`;

        const generatedSnippetCode = generateProp({name: rawId, id: customPropId, value: actualvalue});

        return {
            ...acc,
            ...generatedSnippetCode,
        };
    }, {});

    const tokenMapString = JSON.stringify(tokenMap, null, '\t');

    const tokenFileString = `${tokenMapString}`;

    fs.writeFileSync(targetFile, tokenFileString);
    console.log('Snippets file created');
};

createSnippetsFile();
