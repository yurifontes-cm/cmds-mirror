const categories = {
    color: 'Color',
    type: 'Typography',
    size: 'Size',
    spacing: 'Spacing',
    border: 'Border',
    shadow: 'Shadow',
    layer: 'Layers',
    motion: 'Motion',
}

const variables = [
    {
        'id': '$cmds-snackbar-wrapper-bottom-spacing',
        'value': '50',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-snackbar-wrapper-zindex-layer',
        'value': '$cmds-g-layer-notification',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        id: '$cmds-snackbar-border-radius',
        'value': '4',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-snackbar-padding-vertical',
        'value': '12',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-snackbar-padding-left',
        'value': '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-snackbar-padding-right',
        'value': '$cmds-g-space-base',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-snackbar-border-color',
        'value': 'transparent',
        category: categories.border,
        displayProperty: 'background',
    },
    {
        id: '$cmds-snackbar-text-color',
        'value': '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'color',
    },
    {
        id: '$cmds-snackbar-font-size',
        'value': '$cmds-g-font-size--base',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-snackbar-background-color',
        'value': '$cmds-g-color-almost-black',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-snackbar-box-shadow-focus',
        'value': '0 0 0 2px $cmds-g-color-white, 0 0 0 4px $cmds-g-color-blue-400',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-snackbar-button-color',
        'value': '$cmds-g-color-teal',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-snackbar-button-font-size',
        'value': '$cmds-g-font-size--small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-snackbar-icon-dimensions',
        'value': '24',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;