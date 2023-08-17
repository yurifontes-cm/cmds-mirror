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
        id: '$cmds-textarea-background-color',
        value: '$cmds-g-form-background-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-textarea-text-color',
        value: '$cmds-g-form-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-textarea-border-color',
        value: '$cmds-g-form-border-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-textarea-hover-border-color',
        value: '$cmds-g-form-hover-border-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-textarea-hover-shadow-color',
        value: '$cmds-g-form-hover-shadow-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-textarea-focus-inner-ring-color',
        value: ' $cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-textarea-focus-outer-ring-color',
        value: '$cmds-g-form-focus-outer-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-textarea-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-textarea-counter-text-color',
        value: '$cmds-g-color-text-secondary-medium',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-textarea-counter-font-size',
        value: '12',
        category: categories.size,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-textarea-counter-left-spacing',
        value: '20',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-textarea-counter-top-spacing',
        value: '4',
        category: categories.spacing,
        displayProperty: 'padding',
    },
];

module.exports = variables;
