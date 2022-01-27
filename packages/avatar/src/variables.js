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
        'id': '$cmds-avatar-background-color',
        'value': '$cmds-g-color-text-secondary-dark',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-avatar-text-color',
        'value': '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-avatar-font-weight',
        'value': '$cmds-g-font-weight--medium',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        'id': '$cmds-avatar-size-small-dimensions',
        'value': 30,
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-avatar-size-base-dimensions',
        'value': 48,
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-avatar-size-large-dimensions',
        'value': 60,
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-avatar-size-small-font-size',
        'value': '$cmds-g-font-size--x-small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        'id': '$cmds-avatar-size-base-font-size',
        'value': '$cmds-g-font-size--base',
        category: categories.type,
        displayProperty: 'font-size',
    },
];

module.exports = variables;