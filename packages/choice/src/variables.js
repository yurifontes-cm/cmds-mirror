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
        'id': '$cmds-choice-description-color',
        'value': '$cmds-g-color-text-secondary-medium',
        category: categories.color,
        displayProperty: 'background',
    },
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
        'value': '$cmds-g-color-blue-600',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-background-color',
        value: '$cmds-g-form-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-text-color',
        value: '$cmds-g-form-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-border-color',
        value: '$cmds-g-form-border-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-hover-border-color',
        value: '$cmds-g-form-hover-border-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-hover-shadow-color',
        value: '$cmds-g-form-hover-shadow-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-focus-outer-ring-color',
        value: '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;