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
        'id': '$cmds-choice-input-size',
        'value': '16',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-choice-label-color',
        'value': '$cmds-g-color-grey-900',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-choice-label-font-size',
        'value': '$cmds-g-form-label-font-size',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        'id': '$cmds-choice-styled-size',
        'value': '16',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-choice-styled-border-color',
        'value': '$cmds-g-color-medium-grey',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-choice-styled-box-shadow-hover',
        value: 'rgba(240, 240, 240, 0.5) 0 0 0 4px',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-choice-styled-box-shadow-focus',
        value: '$cmds-g-color-white 0 0 0 2px, $cmds-g-color-blue-400 0 0 0 4px',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        'id': '$cmds-choice-styled-checked-background-color',
        'value': '$cmds-g-color-blue-400',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-choice-styled-indeterminate-border-color',
        'value': '$cmds-g-color-medium-grey',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;