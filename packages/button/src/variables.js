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
        id: '$cmds-button-link-secondary-focus-outer-ring-color',
        value: '$cmds-g-color-border-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-button-small-font-size',
        value: '$cmds-g-font-size-x-small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-button-link-destructive-color',
        value: '$cmds-g-color-red-700',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-padding-ends',
        value: '$cmds-g-spacing-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-padding-sides',
        value: '$cmds-g-spacing-large',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-padding-ends',
        value: '$cmds-g-spacing-x-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-padding-sides',
        value: '$cmds-g-spacing-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-outline-padding-ends',
        value: '$cmds-g-space-micro',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-outline-padding-sides',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-text-padding-ends',
        value: '$cmds-g-space-micro',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-text-padding-sides',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-transition',
        value: '0.1s',
        category: categories.motion,
        displayProperty: 'transition',
    },
];

module.exports = variables;
