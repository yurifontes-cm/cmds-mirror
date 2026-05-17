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
        id: '$cmds-colorpicker-background',
        value: '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-colorpicker-border-radius',
        value: '3px',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-colorpicker-border-color',
        value: 'rgba(0, 0, 0, 0.2)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-colorpicker-shadow',
        value: '0 2px 3px rgba(0, 0, 0, 0.1)',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-colorpicker-focus-shadow',
        value: '0 0 0 2px $cmds-g-color-white, 0 0 0 4px $cmds-g-color-blue-400',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-colorpicker-zindex-layer',
        value: '10',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        id: '$cmds-colorpicker-inner-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-colorpicker-preview-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-colorpicker-output-size',
        value: '32',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;
