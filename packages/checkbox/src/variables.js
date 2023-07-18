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
        'id': '$cmds-checkbox-label-text-color',
        'value': '$cmds-g-label-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-label-font-size',
        'value': '$cmds-g-form-label-font-size',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-checkbox-spacing-between',
        value: '$cmds-g-space-small',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-checkbox-size-20',
        value: '20',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;