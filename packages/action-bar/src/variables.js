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
        id: '$cmds-actionbar-shadow',
        value: '0 4px 8px -4px $cmds-g-color-medium-grey',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        'id': '$cmds-actionbar-font-size',
        'value': '$cmds-g-font-size--base',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-actionbar-background-color-hover',
        value: '$cmds-g-color-bg-light',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-actionbar-outline-color-focus',
        value: '$cmds-g-color-blue-400',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-actionbar-background-color-active',
        value: 'rgba(209, 226, 252, 0.25)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-actionbar-background-color-selected',
        value: '$cmds-g-color-bg-light',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-actionbar-background-color-selected-hover',
        value: '$cmds-g-color-bg-medium',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-actionbar-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-actionbar-description-button-text-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;
