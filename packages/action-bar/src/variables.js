const categories = {
    color: 'Color',
    type: 'Typography',
    size: 'Size',
    spacing: 'Spacing',
    border: 'Border',
    shadow: 'Shadow',
    layer: 'Layers',
    motion: 'Motion',
};

const variables = [
    {
        id: '$cmds-action-bar-shadow-color',
        value: '$cmds-g-color-medium-grey',
        category: categories.shadow,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-action-bar-font-size',
        'value': '$cmds-g-font-size--base',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-action-bar-background-color-hover',
        value: '$cmds-g-color-bg-light',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-action-bar-outline-color-focus',
        value: '$cmds-g-color-blue-400',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-action-bar-background-color-active',
        value: 'rgba(209, 226, 252, 0.25)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-action-bar-background-color-selected',
        value: '$cmds-g-color-bg-light',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-action-bar-background-color-selected-hover',
        value: '$cmds-g-color-bg-medium',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-action-bar-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-action-bar-background-color',
        value: '$cmds-g-color-background-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-action-bar-description-button-text-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;
