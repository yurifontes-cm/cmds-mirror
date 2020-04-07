import {color} from './color';

const colorMap = color.reduce((colorHash, colorItem) => {
    const {id} = colorItem;

    return {
        ...colorHash,
        [id]: colorItem,
    }

}, {});

// wishing for typescript enums here
const categories = {
    'Text color': 'Text color',
}

const createGlobalToken = ({aliasIds = [], id, category, value, description}) => {

    const colorMapValue = colorMap[value];

    return {
        aliasIds,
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
        id: '$cmds-g-color-link-destructive',
        value: '$cmds-g-color-red-700',
        description: 'The text colour for a destructive action',
        category: categories['Text color'],
    }),
    createGlobalToken({
        id: '$cmds-g-color-link',
        value: '$cmds-g-color-blue-600',
        description: 'The main link colour for our application',
        category: categories['Text color'],
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-default',
        value: '$cmds-g-color-grey-900',
        description: 'Default text colour used everywhere in our application',
        category: categories['Text color'],
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-dark',
        value: '$cmds-g-color-grey-800',
        description: 'Darker alternative text colour',
        category: categories['Text color'],
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-medium',
        value: '$cmds-g-color-grey-700',
        description: 'Medium alternative text colour',
        category: categories['Text color'],
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-light',
        value: '$cmds-g-color-grey-600',
        description: 'Light alternative text colour',
        category: categories['Text color'],
    }),
    createGlobalToken({
        id: '$cmds-g-color-text-inactive',
        value: '$cmds-g-color-grey-500',
        description: 'Inactive text colour',
        category: categories['Text color'],
    }),
];
