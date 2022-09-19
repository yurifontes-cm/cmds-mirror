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
        'id': '$cmds-toggle-label-text-color',
        'value': '$cmds-g-color-dark-grey',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-background-color',
        'value': '$cmds-g-color-medium-grey',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-border-radius',
        'value': '10',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        'id': '$cmds-toggle-height',
        'value': '16',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-toggle-width',
        'value': '42',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-toggle-nib-background-color',
        'value': '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-nib-size',
        'value': '24',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-toggle-nib-inset',
        'value': '-4',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-toggle-checked-background-color',
        'value': '$cmds-g-color-green-700',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-focus-border-color',
        'value': '$cmds-g-color-blue-500',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-focus-glow-color',
        'value': 'rgba(63, 71, 80, 0.25)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-focus-shadow',
        'value': 'inset 0 0 0 0 transparent, inset 0 0 0 1px $cmds-toggle-focus-border-color, 0 0 0 2px $cmds-toggle-focus-glow-color',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        'id': '$cmds-toggle-hover-background-color',
        'value': '$cmds-g-color-grey-600',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-nib-shadow',
        'value': '0px 2px 8px rgba(17, 19, 36, 0.18), inset 0 0 0 0 transparent',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        'id': '$cmds-toggle-checked-background-color',
        'value': '$cmds-g-legacy-color-green-700',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-checked-hover-background-color',
        'value': '$cmds-g-legacy-color-green-600',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-toggle-focus-shadow',
        'value': '0 0 0 0 transparent, inset 0 0 0 2px $cmds-g-color-blue-400',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
];

module.exports = variables;