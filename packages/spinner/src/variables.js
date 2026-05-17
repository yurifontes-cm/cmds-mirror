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
        id: '$cmds-spinner-color',
        value: '$cmds-g-color-grey-700',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-spinner-full-zindex-layer',
        value: '$cmds-g-layer-loader',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        id: '$cmds-spinner-size',
        value: '24',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-spinner-thickness',
        value: '2',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-spinner-base-font-size',
        value: '$cmds-g-font-size',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-spinner-large-font-size',
        value: '$cmds-g-font-size-4x-large',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;
