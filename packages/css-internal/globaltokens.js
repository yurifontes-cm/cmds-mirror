import {color} from './color';

const colorMap = color.reduce((colorHash, colorItem) => {
    const {id} = colorItem;

    return {
        ...colorHash,
        [id]: colorItem,
    }

}, {});

const categories = {
    'Text color': 'Text color',
}

const createGlobalToken = ({id, category, value, description}) => {

    const colorMapValue = colorMap[value];

    return {
        aliasIds: [],
        id,
        type: 'global-token',
        category,
        value,
        description,
        keywords: colorMapValue.keywords,
        actualvalue: colorMapValue.value,
    }
}

export const globalTokens = [
    createGlobalToken({
        id: '$cmds-g-color-link',
        value: '$cmds-g-color-blue-600',
        description: 'The main link colour for our application.',
        category: categories['Text color'],
    }),
    createGlobalToken({
        id: '$cmds-g-color-destructive',
        value: '$cmds-g-color-red-700',
        description: 'The text colour for a destructive action.',
        category: categories['Text color'],
    }),
];
