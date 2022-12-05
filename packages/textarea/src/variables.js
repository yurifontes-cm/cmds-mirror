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
        id: '$cmds-textarea-padding-vertical',
        value: '$cmds-g-spacing-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-textarea-padding-horizontal',
        value: '$cmds-g-spacing',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-textarea-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-textarea-box-shadow',
        value: 'inset 0 0 0 1px $cmds-textarea-border-color',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-textarea-background-color',
        value: '$cmds-g-color-white',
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
        id: '$cmds-textarea-text-color',
        value: '$cmds-g-color-text',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-textarea-font-size',
        value: '$cmds-g-font-size-small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-textarea-hover-shadow',
        value: 'inset 0 0 0 1px $cmds-g-color-grey-200, 0 0 0 6px $cmds-g-color-grey-100',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-textarea-focus-shadow',
        value: 'inset 0 0 0 1px $cmds-g-form-focus-border-color, 0 0 0 2px $cmds-g-color-white, 0 0 0 4px $cmds-g-color-blue-400',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-textarea-invalid-shadow',
        value: 'inset 0 0 0 1px $cmds-g-form-invalid-focus-border-color',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-textarea-invalid-hover-shadow',
        value: 'inset 0 0 0 1px $cmds-g-form-invalid-focus-border-color, 0 0 0 6px $cmds-g-color-grey-100',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-textarea-invalid-focus-shadow',
        value: 'inset 0 0 0 1px $cmds-g-form-invalid-focus-border-color, inset 0 0 0 1px $cmds-g-form-focus-border-color, 0 0 0 2px $cmds-g-color-white, 0 0 0 4px $cmds-g-color-blue-400',
        category: categories.shadow,
        displayProperty: 'box-shadow',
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
