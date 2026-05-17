import fs from 'fs';
import {globalTokens as rawGlobaltokens} from './globaltokens-build';
import {border} from './border';
import {spacing} from './spacing';
import {fontSize, font, fontWeight, fontFamily} from './typography';
import {color} from './color';

const globalTokens = rawGlobaltokens;

const generateProp = ({name, id, value}) => {
    // grab the id and split by `-` to get the prefix

    const prefix = name.split('-');

    return {
        [`${name}`]: `${value}`,
    };
};

const createSnippetsFile = () => {
    const targetFile = './cmds-tokens.json';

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

    const colorMap = color.reduce((acc, curr) => {
        const {id, value, keywords} = curr;

        // const isLegacy = keywords.includes('legacy');

        // if (isLegacy) {
        //     return acc;
        // }

        const rawId = id.slice(1);

        return {
            ...acc,
            [rawId]: `${value}`,
        };
    }, {});

    const borderMap = border.reduce((acc, curr) => {
        const {id, value, keywords} = curr;

        const rawId = id.slice(1);

        return {
            ...acc,
            [rawId]: `${value}`,
        };
    }, {});

    const spacingMap = spacing.reduce((acc, curr) => {
        const {id, value, keywords} = curr;

        const isLegacy = keywords.includes('legacy');

        if (isLegacy) {
            return acc;
        }

        const rawId = id.slice(1);

        return {
            ...acc,
            [rawId]: `${value}`,
        };
    }, {});

    const fontFamilyMap = fontFamily.reduce((acc, curr) => {
        const {id, value, keywords} = curr;

        const isLegacy = keywords.includes('legacy');

        if (isLegacy) {
            return acc;
        }

        const rawId = id.slice(1);

        return {
            ...acc,
            [rawId]: `${value}`,
        };
    }, {});

    const fontWeightMap = fontWeight.reduce((acc, curr) => {
        const {id, value, keywords} = curr;

        const isLegacy = keywords.includes('legacy');

        if (isLegacy) {
            return acc;
        }

        const rawId = id.slice(1);

        return {
            ...acc,
            [rawId]: `${value}`,
        };
    }, {});

    const fontSizeMap = fontSize.reduce((acc, curr) => {
        const {id, value, keywords} = curr;

        const isLegacy = keywords.includes('legacy');

        if (isLegacy) {
            return acc;
        }

        const rawId = id.slice(1);

        return {
            ...acc,
            [rawId]: `${value}`,
        };
    }, {});

    const fontMap = font.reduce((acc, curr) => {
        const {id, value, keywords} = curr;

        const isLegacy = keywords.includes('legacy');

        if (isLegacy) {
            return acc;
        }

        const rawId = id.slice(1);

        return {
            ...acc,
            [rawId]: `${value}`,
        };
    }, {});

    const tokenMapCombined = {
        ...tokenMap,
        ...spacingMap,
        ...borderMap,
        ...fontFamilyMap,
        ...fontSizeMap,
        ...fontWeightMap,
        ...fontMap,
        ...colorMap,
    };

    const tokenMapString = JSON.stringify(tokenMapCombined, null, '\t');

    const tokenFileString = `${tokenMapString}`;

    fs.writeFileSync(targetFile, tokenFileString);
    console.log('Snippets file created');
};

createSnippetsFile();
