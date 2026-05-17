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
        id: '$cmds-banner-background-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-banner-padding-horizontal',
        value: '$cmds-g-spacing-x-large',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-banner-padding-vertical',
        value: '$cmds-g-spacing-large',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-banner-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border',
    },
    {
        id: '$cmds-banner-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-banner-color-inset-width',
        value: '11',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-banner-appearance-success-color',
        value: '$cmds-g-color-bg-status-success',
        category: categories.color,
        displayProperty: 'background',
    },

    // enclosed backgrounds
    {
        id: '$cmds-banner-enclosed-appearance-info-background-color',
        value: '#eaeefb',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-banner-enclosed-appearance-error-background-color',
        value: '#fae6e6',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-banner-enclosed-appearance-caution-background-color',
        value: '#fbf7ea',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-banner-enclosed-appearance-success-background-color',
        value: '#f4fbea',
        category: categories.color,
        displayProperty: 'background',
    },
    // enclosed foregrounds
    {
        id: '$cmds-banner-enclosed-appearance-info-color',
        value: '#1f2a4e',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-banner-enclosed-appearance-error-color',
        value: '#431212',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-banner-enclosed-appearance-caution-color',
        value: '#443b1b',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-banner-enclosed-appearance-success-color',
        value: '#32431a',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-banner-appearance-info-color',
        value: '$cmds-g-color-bg-status-info',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-banner-appearance-error-color',
        value: '$cmds-g-color-bg-status-error',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-banner-appearance-caution-color',
        value: '$cmds-g-color-bg-status-warning',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-banner-heading-font-size',
        value: '$cmds-g-font-size-large',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-banner-heading-font-weight',
        value: '$cmds-g-font-weight-semi-bold',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        id: '$cmds-banner-content-spacing-left',
        value: '$cmds-g-spacing-large',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-banner-icon-min-width',
        value: '28',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;
