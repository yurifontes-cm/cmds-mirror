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
        id: '$cmds-lozenge-border-radius',
        value: '2',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-lozenge-font-size',
        value: '$cmds-g-font-size-2x-small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-lozenge-font-weight',
        value: '$cmds-g-font-weight-bold',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        id: '$cmds-lozenge-line-height',
        value: '1.2',
        category: categories.type,
        displayProperty: 'line-height',
    },
    {
        id: '$cmds-lozenge-vertical-spacing',
        value: '$cmds-g-spacing-2x-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-lozenge-horizontal-spacing',
        value: '$cmds-g-spacing-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-lozenge-light-background-color',
        value: '$cmds-g-color-grey-100',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-lozenge-light-text-color',
        value: '$cmds-g-color-grey-distinct',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-lozenge-dark-background-color',
        value: '$cmds-g-color-grey-900',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-lozenge-dark-text-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;
