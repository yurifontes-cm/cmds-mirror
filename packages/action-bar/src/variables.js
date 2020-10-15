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
];

module.exports = variables;
