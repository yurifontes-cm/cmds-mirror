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
        'id': '$cmds-dialog-horizontal-spacing',
        'value': '$cmds-g-space-medium',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-dialog-vertical-spacing',
        'value': '$cmds-g-space-base',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-dialog-overlay-background-color',
        'value': 'rgba($cmds-g-color-almost-black, 0.25)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-dialog-overlay-zindex-layer',
        'value': '$cmds-g-layer-8',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        'id': '$cmds-dialog-takeover-background-color',
        'value': '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-dialog-border-color',
        'value': '$cmds-g-color-grey-200',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-dialog-inner-wrapper-background-color',
        'value': '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-dialog-inner-wrapper-border-color',
        'value': '$cmds-g-color-border-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-dialog-inner-wrapper-border-radius',
        'value': '4',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        'id': '$cmds-dialog-inner-wrapper-zindex-layer',
        'value': '$cmds-g-layer-9',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        'id': '$cmds-dialog-content-text-color',
        'value': '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-dialog-action-between-spacing',
        'value': '$cmds-g-space-base',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-dialog-close-button-top-position',
        'value': '8',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-dialog-close-button-right-position',
        'value': '12',
        category: categories.spacing,
        displayProperty: 'padding',
    },
];

module.exports = variables;