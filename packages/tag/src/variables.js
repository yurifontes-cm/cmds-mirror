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
        id: '$cmds-tag-height',
        value: '22',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tag-spacing',
        value: '6',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tag-grid-spacing',
        value: '6',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tag-label-padding-vertical',
        value: '5',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tag-label-padding-horizontal',
        value: '$cmds-g-space-tiny',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tag-label-transition',
        value: 'background $cmds-g-transition-instant linear, box-shadow $cmds-g-transition-instant $cmds-g-transition-ease',
        category: categories.motion,
        displayProperty: 'transition',
    },
    {
        id: '$cmds-tag-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border',
    },
    {
        id: '$cmds-tag-font-size',
        value: '$cmds-g-font-size--x-small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-tag-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-tag-delete-button-hover-text-color',
        value: '$cmds-g-color-dark-grey',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-tag-delete-button-transition',
        value: 'background $cmds-g-transition-instant linear, box-shadow $cmds-g-transition-instant $cmds-g-transition-ease',
        category: categories.motion,
        displayProperty: 'transition',
    },
    {
        id: '$cmds-tag-hover-background-color',
        value: '#e4e4e5',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-tag-focus-background-color',
        value: '$cmds-g-color-blue-100',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-tag-focus-box-shadow',
        value: '0 0 0 2px $cmds-g-color-white, 0 0 0 4px $cmds-g-color-blue-400',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-tag-add-button-text-color',
        value: '$cmds-g-color-blue-500',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-tag-add-button-transition',
        value: 'background $cmds-g-transition-instant linear, box-shadow $cmds-g-transition-instant $cmds-g-transition-ease',
        category: categories.motion,
        displayProperty: 'transition',
    },
];

module.exports = variables;
