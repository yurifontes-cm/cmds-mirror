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
        'id': '$cmds-choice-icon-color',
        'value': '$cmds-g-color-grey-300',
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
        'id': '$cmds-choice-checked-color',
        'value': '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;