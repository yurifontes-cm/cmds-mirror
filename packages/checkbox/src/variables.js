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
        'id': '$cmds-checkbox-box-background-color',
        'value': '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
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
        'id': '$cmds-checkbox-box-border-color',
        'value': '$cmds-g-color-grey-medium',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-hover-box-border-color',
        'value': '$cmds-g-color-grey-500',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-hover-box-inner-ring-color',
        'value': 'rgba(240, 240, 240, 0.5)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-focus-box-border-color',
        'value': '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-checked-box-background',
        'value': '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-checked-box-border-color',
        'value': '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-checked-hover-box-border-color',
        'value': '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-checked-focus-box-inner-ring-color',
        'value': '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-checked-focus-box-outer-ring-color',
        'value': '$cmds-g-color-focus',
        category: categories.color,
        displayProperty: 'background',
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