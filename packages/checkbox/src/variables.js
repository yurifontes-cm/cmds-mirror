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
        'id': '$cmds-checkbox-input-size',
        'value': '16',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-checkbox-label-color',
        'value': '$cmds-g-color-grey-900',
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
        'id': '$cmds-checkbox-styled-size',
        'value': '16',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-checkbox-styled-border-color',
        'value': '$cmds-g-color-medium-grey',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-checkbox-styled-box-shadow-hover',
        value: 'rgba(240, 240, 240, 0.5) 0 0 0 4px',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-checkbox-styled-box-shadow-focus',
        value: '$cmds-g-color-white 0 0 0 2px, $cmds-g-color-blue-400 0 0 0 4px',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        'id': '$cmds-checkbox-styled-checked-background-color',
        'value': '$cmds-g-color-blue-400',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-checkbox-styled-indeterminate-border-color',
        'value': '$cmds-g-color-medium-grey',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-checkbox-size-20',
        value: '20',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;