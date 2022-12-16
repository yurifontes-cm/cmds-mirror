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
        'id': '$cmds-choice-heading-color',
        'value': '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-choice-heading-font-size',
        'value': '$cmds-g-font-size',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        'id': '$cmds-choice-heading-font-weight',
        'value': '$cmds-g-font-weight-bold',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        'id': '$cmds-choice-description-font-size',
        'value': '$cmds-g-font-size-small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        'id': '$cmds-choice-icon-color-selected',
        'value': '$cmds-g-color-blue-600',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-choice-panel-spacing-vertical',
        'value': '23',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-choice-panel-spacing-horizontal',
        'value': '32',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;