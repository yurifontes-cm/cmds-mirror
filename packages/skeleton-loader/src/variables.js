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
        id: '$cmds-skeleton-loader-row-left-spacing',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-skeleton-loader-row-item-background-color',
        value: '$cmds-g-color-grey-200',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-skeleton-loader-row-item-height',
        value: '12',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-skeleton-loader-row-item-gradient-color-1',
        value: '$cmds-g-color-grey-100',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-skeleton-loader-row-item-gradient-color-2',
        value: '$cmds-g-color-grey-200',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-skeleton-loader-row-item-spacing-below',
        value: '$cmds-g-space-tiny',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-skeleton-loader-row-spacing',
        value: '$cmds-g-space-tiny',
        category: categories.spacing,
        displayProperty: 'padding',
    },
];

module.exports = variables;
