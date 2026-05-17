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
        id: '$cmds-select-line-height',
        value: '1.5',
        category: categories.type,
        displayProperty: 'line-height',
    },
    {
        id: '$cmds-select-connect-right-spacing',
        value: '$cmds-g-form-connect-right-spacing',
        category: categories.spacing,
        displayProperty: 'padding',
    },
];

module.exports = variables;
