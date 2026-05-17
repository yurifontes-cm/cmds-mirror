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
        id: '$cmds-progress-heading-font-size',
        value: '$cmds-g-font-size',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-progress-heading-font-weight',
        value: '700',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        id: '$cmds-progress-heading-spacing-below',
        value: '$cmds-g-spacing-x-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-progress-bar-border-radius',
        value: '15',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-progress-background-stroke',
        value: '$cmds-g-color-grey-200',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-progress-primary-background-color',
        value: '$cmds-g-legacy-color-green-600',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-progress-secondary-background-color',
        value: '$cmds-g-color-yellow',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-progress-path-stroke-width',
        value: '4',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;
