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
        id: '$cmds-box-background-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-box-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-box-shadow-color',
        value: 'rgba(142, 154, 173, 0.1)',
        category: categories.shadow,
        displayProperty: 'background',
    },
    {
        id: '$cmds-box-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-box-dark-background-color',
        value: '$cmds-g-color-bg-light',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;
